import { Component, computed, input, output } from '@angular/core';

@Component({ selector: 'app-quiz-result', standalone: true, templateUrl: './quiz-result.html', styleUrl: './quiz-result.css' })
export class QuizResult {
  score = input.required<number>();
  total = input.required<number>();
  retry = output<void>();
  percent = computed(() => (this.total() ? Math.round((this.score() / this.total()) * 100) : 0));
  message = computed(() => (this.percent() === 100 ? 'Parfait ! 🎉' : this.percent() >= 50 ? 'Bien joué !' : 'Continue à explorer pour progresser.'));
}
