import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatMsg, ChatbotService } from '@core/services/chatbot.service';

/** Assistant flottant : répond aux questions sur les sujets et pose des questions de quiz. */
@Component({ selector: 'app-chatbot', standalone: true, imports: [FormsModule], templateUrl: './chatbot.html', styleUrl: './chatbot.css' })
export class Chatbot {
  private bot = inject(ChatbotService);
  open = signal(false);
  typing = signal(false);
  msgs = signal<ChatMsg[]>([this.bot.greeting()]);
  input = ''; // formulaire « template-driven » : [(ngModel)]
  scroll = viewChild<ElementRef<HTMLDivElement>>('scroll');

  async send(text?: string) {
    const t = (text ?? this.input).trim();
    if (!t || this.typing()) return;
    this.input = '';
    this.msgs.update(m => [...m, { from: 'user', text: t }]); this.typing.set(true); this.toBottom();
    const r = await this.bot.reply(t);
    await new Promise(res => setTimeout(res, 350));
    this.typing.set(false); this.msgs.update(m => [...m, r]); this.toBottom();
  }
  private toBottom() { setTimeout(() => { const e = this.scroll()?.nativeElement; if (e) e.scrollTop = e.scrollHeight; }); }
}
