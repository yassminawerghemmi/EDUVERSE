import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { makeTopic } from '../../testing/fixtures';
import { ChatbotService } from './chatbot.service';

describe('ChatbotService', () => {
  let bot: ChatbotService;
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    bot = TestBed.inject(ChatbotService);
    const http = TestBed.inject(HttpTestingController);
    http.expectOne(r => r.url.endsWith('/topics')).flush([makeTopic()]);
    http.expectOne(r => r.url.endsWith('/domains')).flush([{ id: 1, name: 'Anatomie', icon: '🫀', color: '#e11d48' }]);
    http.expectOne(r => r.url.endsWith('/quizzes')).flush([{ id: 1, topicId: 1, questions: [{ text: 'Combien de cavités a le cœur ?', options: ['2', '3', '4', '5'], answer: 2 }] }]);
  });

  it('donne un fait précis', async () => expect((await bot.reply('Quel est le poids du coeur ?')).text).toContain('250–350 g'));
  it('liste les composants', async () => expect((await bot.reply('Quels sont les composants du cœur ?')).text).toContain('Aorte'));
  it('explique un composant', async () => expect((await bot.reply("C'est quoi l'aorte ?")).text).toContain('Grosse artère'));
  it('liste les sujets d\'un domaine', async () => expect((await bot.reply('anatomie')).text).toContain('Cœur'));
  it('pose une question puis corrige une bonne réponse (option numérique)', async () => {
    const q = await bot.reply('Pose-moi une question');
    expect(q.options).toEqual(['2', '3', '4', '5']);
    const r = await bot.reply('4');
    expect(r.text).toContain('✅'); expect(r.text).toContain('Score : 1/1');
  });
  it('corrige une mauvaise réponse', async () => {
    await bot.reply('quiz sur le coeur');
    expect((await bot.reply('2')).text).toContain('❌');
  });
  it('termine le quiz avec le score', async () => {
    await bot.reply('quiz'); await bot.reply('4');
    expect((await bot.reply('arrêter le quiz')).text).toContain('1/1');
  });
  it("répond poliment à une phrase inconnue", async () => expect((await bot.reply('zzz qqq')).text).toContain('pas bien compris'));
});
