import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { TopicService } from '@core/services/topic.service';
import { Quiz } from '@features/quiz/models/quiz.model';
import { Topic } from '@features/topics/models/topic.model';

/** Les données résolues sont liées aux inputs `quiz` et `topic` du composant (withComponentInputBinding). */
export const quizResolver: ResolveFn<Quiz | undefined> = route =>
  inject(TopicService).getQuiz(+route.paramMap.get('topicId')!).pipe(catchError(() => of(undefined)));

export const topicResolver: ResolveFn<Topic | undefined> = route =>
  inject(TopicService).getTopic(+route.paramMap.get('topicId')!).pipe(catchError(() => of(undefined)));
