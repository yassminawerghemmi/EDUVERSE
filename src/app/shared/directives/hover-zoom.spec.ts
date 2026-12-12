import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HoverZoomDirective } from './hover-zoom.directive';

@Component({ standalone: true, imports: [HoverZoomDirective], template: `<div appHoverZoom>carte</div>` })
class Host {}

describe('HoverZoomDirective', () => {
  it('agrandit au survol et revient à la normale', () => {
    const f = TestBed.createComponent(Host); f.detectChanges();
    const el = (f.nativeElement as HTMLElement).querySelector('div')!;
    el.dispatchEvent(new Event('mouseenter')); expect(el.style.transform).toBe('scale(1.03)');
    el.dispatchEvent(new Event('mouseleave')); expect(el.style.transform).toBe('scale(1)');
  });
});
