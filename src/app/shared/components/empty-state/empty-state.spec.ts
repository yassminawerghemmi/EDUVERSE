import { TestBed } from '@angular/core/testing';
import { EmptyState } from './empty-state';

describe('EmptyState', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(EmptyState);
    
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
