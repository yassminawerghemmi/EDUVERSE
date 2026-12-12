import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NotFound } from './not-found';

describe('NotFound', () => {
  it('affiche 404', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const f = TestBed.createComponent(NotFound); f.detectChanges();
    expect((f.nativeElement as HTMLElement).textContent).toContain('404');
  });
});
