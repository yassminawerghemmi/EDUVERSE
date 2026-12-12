import { Directive, ElementRef, HostListener, inject } from '@angular/core';

/** Agrandit légèrement l'élément au survol. */
@Directive({ selector: '[appHoverZoom]', standalone: true })
export class HoverZoomDirective {
  private el = inject(ElementRef).nativeElement as HTMLElement;
  constructor() { this.el.style.transition = 'transform .2s'; }
  @HostListener('mouseenter') on() { this.el.style.transform = 'scale(1.03)'; }
  @HostListener('mouseleave') off() { this.el.style.transform = 'scale(1)'; }
}
