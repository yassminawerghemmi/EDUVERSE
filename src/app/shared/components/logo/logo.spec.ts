import { TestBed } from '@angular/core/testing';
import { Logo } from './logo';

describe('Logo', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(Logo);
    
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
