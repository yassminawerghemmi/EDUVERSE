import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Domain, Part, Topic } from '@features/topics/models/topic.model';
import { Question, Quiz } from '@features/quiz/models/quiz.model';
import { TopicService } from './topic.service';
import { AuthService } from './auth.service';

export interface ChatMsg { from: 'bot' | 'user'; text: string; options?: string[]; }
const norm = (s: string) => s.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const has = (n: string, w: string) => new RegExp(`\\b${w.replace(/s$/, '')}s?\\b`).test(n);
const STOP = new Set(['droit', 'droite', 'gauche', 'interne', 'externe', 'superieure', 'inferieure', 'cardiaque']);

/** Assistant à base de règles : répond aux questions sur les sujets et pose des questions de quiz. */
@Injectable({ providedIn: 'root' })
export class ChatbotService {
  private topics: Topic[] = []; private domains: Domain[] = []; private quizzes: Quiz[] = [];
  private api = inject(TopicService);
  private auth = inject(AuthService);
  private ready: Promise<void>;
  private pending: { q: Question; t: Topic } | null = null;
  private asked = 0; private score = 0;
  constructor() {
    this.ready = Promise.all([firstValueFrom(this.api.getTopics()), firstValueFrom(this.api.getDomains()), firstValueFrom(this.api.getQuizzes())])
      .then(([t, d, q]) => { this.topics = t; this.domains = d; this.quizzes = q; }).catch(() => {});
  }
  greeting(): ChatMsg {
    return { from: 'bot', text: `Bonjour ${this.auth.user()?.name ?? ''} ! Je suis l'assistant EduVerse. Pose-moi une question sur un sujet (ex. « Quels sont les composants du cœur ? ») ou demande-moi de t'interroger.`,
      options: ['Pose-moi une question', 'Composants du cœur', "Qu'est-ce que l'ADN ?", 'Aide'] };
  }
  async reply(text: string): Promise<ChatMsg> {
    await this.ready;
    const n = norm(text);
    if (!this.topics.length) return this.bot("Je n'arrive pas à charger les données. Lance l'API avec « npm run api ».");
    if (this.pending) { const r = this.evaluate(n); if (r) return r; }
    if (/\b(arret|arreter|stop|termin|fin du quiz)/.test(n)) return this.stop();
    if (/\b(bonjour|salut|hello|bonsoir|coucou)\b/.test(n)) return this.greeting();
    if (/\bmerci\b/.test(n)) return this.bot('Avec plaisir ! Une autre question ?', ['Pose-moi une question']);
    if (/qui es tu|ton nom|tu es qui/.test(n)) return this.bot("Je suis l'assistant d'EduVerse : je réponds à tes questions sur l'anatomie, la biologie et l'informatique, et je peux te poser des questions de quiz.");
    if (/\b(aide|help|que sais tu|que peux tu)\b/.test(n)) return this.help();
    const found = this.findTopic(n);
    if (/quiz|questionn|teste|interrog|exercice|pose (moi )?(une )?question|question suivante|encore une|autre question/.test(n)) return this.ask(found?.t);
    if (found) return this.answer(n, found.t, found.part);
    const dom = this.domains.find(d => has(n, norm(d.name)));
    if (dom) { const ts = this.topics.filter(t => t.domainId === dom.id); return this.bot(`Domaine ${dom.name} : ${ts.map(t => t.title).join(', ')}.`, ts.slice(0, 4).map(t => t.title)); }
    if (/(liste|sujets|themes|quoi apprendre|que puis je apprendre)/.test(n)) return this.bot(`Sujets disponibles : ${this.topics.map(t => t.title).join(', ')}.`, this.topics.slice(0, 4).map(t => t.title));
    return this.bot("Je n'ai pas bien compris. Essaie avec le nom d'un sujet (cœur, ADN, processeur…) ou demande « Pose-moi une question ».", ['Pose-moi une question', 'Aide']);
  }

  private bot(text: string, options?: string[]): ChatMsg { return { from: 'bot', text, options }; }
  private help(): ChatMsg {
    return this.bot("Je peux :\n• décrire un sujet (« Parle-moi du cerveau »)\n• lister ses composants (« Composants de la cellule »)\n• donner un fait (« Poids du cœur », « Fréquence du processeur »)\n• t'interroger (« Pose-moi une question sur l'ADN »)",
      ['Pose-moi une question', 'Composants du processeur']);
  }
  private findTopic(n: string): { t: Topic; part?: Part } | null {
    let best: { t: Topic; part?: Part; score: number } | null = null;
    for (const t of this.topics) {
      let score = 0, part: Part | undefined; const tw = norm(t.title).split(' ');
      tw.filter(w => w.length >= 3).forEach(w => { if (has(n, w)) score += w.length; });
      t.parts.forEach(p => {
        const pn = norm(p.name);
        if (n.includes(pn)) { score += 6; part = p; return; }
        const w = pn.split(' ').find(x => x.length >= 5 && !STOP.has(x) && !tw.includes(x));
        if (w && has(n, w)) { score += 3; part = part ?? p; }
      });
      if (score > 0 && (!best || score > best.score)) best = { t, part, score };
    }
    return best;
  }
  private answer(n: string, t: Topic, part?: Part): ChatMsg {
    const more = [`Composants : ${t.title}`, `Quiz : ${t.title}`];
    if (/(compos|partie|contient|compose|structure|element|interne|organe)/.test(n)) return this.bot(`${t.title} : ${t.parts.length} composants.\n` + t.parts.map(p => `• ${p.name} : ${p.desc}`).join('\n'), [`Quiz : ${t.title}`]);
    if (part) return this.bot(`${part.name} (${t.title}) : ${part.desc}`, more);
    if (/(saviez|anecdote|curios|fun fact|etonn)/.test(n)) return this.bot(t.didYouKnow, more);
    if (/(importan|utile|pourquoi|role)/.test(n)) return this.bot(`${t.title} : ${t.importance}`, more);
    if (/(difficile|niveau|facile)/.test(n)) return this.bot(`${t.title} est de niveau « ${t.difficulty} ».`, more);
    const facts = t.facts.filter(f => norm(f.label).split(' ').some(w => w.length >= 3 && has(n, w)));
    if (facts.length) return this.bot(facts.map(f => `${f.label} de ${t.title} : ${f.value}`).join('\n'), more);
    if (/(combien|taille|poids|localis|ou se|fonction|vitesse|capacite|frequence|nombre|technologie|interface)/.test(n)) return this.bot(t.facts.map(f => `${f.label} : ${f.value}`).join('\n'), more);
    return this.bot(`${t.title} (${t.subtitle}) : ${t.description}`, more);
  }
  private ask(t?: Topic): ChatMsg {
    const pool = this.quizzes.filter(q => !t || q.topicId === t.id).flatMap(q => q.questions.map(x => ({ q: x, t: this.topics.find(tp => tp.id === q.topicId)! })));
    if (!pool.length) return this.bot("Je n'ai pas de question pour ce sujet.");
    const pick = pool[Math.floor(Math.random() * pool.length)]; this.pending = pick;
    return this.bot(`❓ (${pick.t.title}) ${pick.q.text}`, pick.q.options);
  }
  private evaluate(n: string): ChatMsg | null {
    const p = this.pending!, opts = p.q.options.map(norm); let idx = -1;
    idx = opts.findIndex(o => o === n); // le texte exact d'une option prime (ex. « 4 »)
    if (idx < 0) {
      const letter = n.match(/^(?:reponse )?([a-d])$/);
      if (letter) idx = 'abcd'.indexOf(letter[1]); else if (/^[1-4]$/.test(n)) idx = +n - 1;
    }
    if (idx < 0) idx = opts.findIndex(o => o.length > 2 && n.includes(o));
    if (idx < 0 || idx >= opts.length) { this.pending = null; return null; }
    this.pending = null; this.asked++; const ok = idx === p.q.answer; if (ok) this.score++;
    const good = p.q.options[p.q.answer];
    return this.bot((ok ? `✅ Bonne réponse : ${good} !` : `❌ Pas tout à fait. La bonne réponse est : ${good}.`) + `\nLe saviez-vous ? ${p.t.didYouKnow}\nScore : ${this.score}/${this.asked}`, ['Question suivante', 'Arrêter le quiz']);
  }
  private stop(): ChatMsg {
    if (!this.asked) { this.pending = null; return this.bot('Aucun quiz en cours.', ['Pose-moi une question']); }
    const msg = `Quiz terminé : ${this.score}/${this.asked}. ${this.score === this.asked ? 'Parfait ! 🎉' : 'Continue à explorer pour progresser !'}`;
    this.pending = null; this.asked = 0; this.score = 0; return this.bot(msg, ['Pose-moi une question']);
  }
}
