import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Topic } from '@features/topics/models/topic.model';
import { Quiz } from '../../models/quiz.model';
import { QuestionItem } from '../question/question';
import { QuizResult } from '../quiz-result/quiz-result';

/** Page du quiz : `quiz` et `topic` arrivent du resolver de la route (withComponentInputBinding). */
@Component({ selector: 'app-quiz-page', standalone: true, imports: [RouterLink, EmptyState, QuestionItem, QuizResult], templateUrl: './quiz-page.html', styleUrl: './quiz-page.css' })
export class QuizPage {
  quiz = input<Quiz | undefined>();
  topic = input<Topic | undefined>();
  private toastr = inject(ToastrService);

  index = signal(0);
  score = signal(0);
  total = computed(() => this.quiz()?.questions.length ?? 0);
  current = computed(() => this.quiz()?.questions[this.index()]);
  finished = computed(() => this.total() > 0 && this.index() >= this.total());
  progress = computed(() => (this.total() ? Math.round((this.index() / this.total()) * 100) : 0));

  constructor() {
    effect(() => { if (this.finished()) this.toastr.success(`Score : ${this.score()} / ${this.total()}`, 'Quiz terminé'); });
  }
  onAnswer(choice: number) {
    const q = this.current();
    if (q && choice === q.answer) this.score.update(s => s + 1);
    this.index.update(i => i + 1);
  }
  reset() { this.index.set(0); this.score.set(0); }
}
