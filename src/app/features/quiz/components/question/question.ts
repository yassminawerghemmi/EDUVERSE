import { Component, effect, input, output, signal } from '@angular/core';
import { Question } from '../../models/quiz.model';

/** Composant imbriqué (équivalent de l'exercice Enseignant/Étudiant) : input question → output answered. */
@Component({ selector: 'app-question', standalone: true, templateUrl: './question.html', styleUrl: './question.css' })
export class QuestionItem {
  question = input.required<Question>();
  answered = output<number>();
  picked = signal(-1);

  constructor() { effect(() => { this.question(); this.picked.set(-1); }); }

  choose(i: number) {
    if (this.picked() >= 0) return;
    this.picked.set(i);
    setTimeout(() => this.answered.emit(i), 700); // laisse voir la correction avant la question suivante
  }
  style(i: number): string {
    if (this.picked() < 0) return 'hover:bg-teal-50';
    if (i === this.question().answer) return 'bg-green-100 border-green-500';
    return i === this.picked() ? 'bg-red-100 border-red-400' : 'opacity-60';
  }
}
