import { TitleCasePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { TopicService } from '@core/services/topic.service';
import { TruncatePipe } from '@shared/pipes/truncate-pipe';
import { noWhitespace } from '@shared/validators/auth.validators';
import { Difficulty, Domain, Topic } from '@features/topics/models/topic.model';

/** CRUD complet via HTTP : GET (liste), POST (ajout), PATCH (niveau), DELETE (suppression). */
@Component({ selector: 'app-admin-topics', standalone: true, imports: [ReactiveFormsModule, TitleCasePipe, TruncatePipe], templateUrl: './admin-topics.html', styleUrl: './admin-topics.css' })
export class AdminTopics {
  private api = inject(TopicService);
  private fb = inject(NonNullableFormBuilder);
  private toastr = inject(ToastrService);

  topics = signal<Topic[]>([]);
  domains = toSignal(this.api.getDomains(), { initialValue: [] as Domain[] });
  levels: Difficulty[] = ['facile', 'moyen', 'difficile'];
  models = [{ v: 'cell', l: 'Cellule' }, { v: 'dna', l: 'ADN' }, { v: 'mito', l: 'Mitochondrie' }, { v: 'cpu', l: 'Processeur' }, { v: 'ram', l: 'RAM' }, { v: 'mobo', l: 'Carte mère' }, { v: 'ssd', l: 'SSD' }, { v: 'gpu', l: 'Carte graphique' }, { v: 'hdd', l: 'Disque dur' }];

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3), noWhitespace]],
    domainId: [1],
    category: ['', Validators.required],
    difficulty: ['facile' as Difficulty],
    model: ['cell'],
    icon: ['📘'],
    description: ['', [Validators.required, Validators.minLength(20)]]
  });

  constructor() { this.load(); }
  load() { this.api.getTopics().subscribe(t => this.topics.set(t)); }

  add() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    const tpl = this.topics().find(t => t.model === v.model); // on réutilise les composants 3D d'un sujet du même modèle
    const topic: Omit<Topic, 'id'> = {
      domainId: +v.domainId, title: v.title, subtitle: v.category, category: v.category, difficulty: v.difficulty, description: v.description,
      facts: [{ label: 'Catégorie', value: v.category }], didYouKnow: '', importance: '', color: tpl?.color ?? '#2563eb', icon: v.icon || '📘',
      wiki: tpl?.wiki ?? v.title, parts: tpl?.parts ?? [], model: v.model
    };
    this.api.addTopic(topic).subscribe(t => { this.topics.update(l => [...l, t]); this.toastr.success(`« ${t.title} » ajouté`); this.form.reset(); });
  }
  changeLevel(t: Topic, level: string) {
    this.api.updateTopic(t.id, { difficulty: level as Difficulty }).subscribe(u => { this.topics.update(l => l.map(x => (x.id === u.id ? u : x))); this.toastr.info('Niveau mis à jour'); });
  }
  remove(t: Topic) {
    if (!confirm(`Supprimer « ${t.title} » ?`)) return;
    this.api.deleteTopic(t.id).subscribe(() => { this.topics.update(l => l.filter(x => x.id !== t.id)); this.toastr.warning(`« ${t.title} » supprimé`); });
  }
  domainName(id: number) { return this.domains().find(d => d.id === id)?.name ?? '—'; }
}
