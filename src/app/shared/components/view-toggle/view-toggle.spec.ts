import { TestBed } from '@angular/core/testing';
import { ViewToggle } from './view-toggle';

describe('ViewToggle', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(ViewToggle);
    
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
