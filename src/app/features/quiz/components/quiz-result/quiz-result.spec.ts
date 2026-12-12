import { TestBed } from '@angular/core/testing';
import { QuizResult } from './quiz-result';

describe('QuizResult', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(QuizResult);
    fixture.componentRef.setInput('score', 2); fixture.componentRef.setInput('total', 3);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
