import { TestBed } from '@angular/core/testing';
import { QuestionItem } from './question';

describe('QuestionItem', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(QuestionItem);
    fixture.componentRef.setInput('question', { text: 'Q ?', options: ['a', 'b'], answer: 0 });
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
