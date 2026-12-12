import { TestBed } from '@angular/core/testing';
import { LevelBadge } from './level-badge';

describe('LevelBadge', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(LevelBadge);
    fixture.componentRef.setInput('level', 'moyen');
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
