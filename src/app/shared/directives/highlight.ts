import { Directive, ElementRef, Renderer2, effect, inject, input } from '@angular/core';

/** Surligne dans `text` toutes les occurrences de `term` (ex. mot recherché). */
@Directive({ selector: '[appHighlight]', standalone: true })
export class Highlight {
  text = input('');
  term = input('');
  private host = inject(ElementRef).nativeElement as HTMLElement;
  private renderer = inject(Renderer2);

  constructor() { effect(() => this.render(this.text(), this.term().trim())); }

  private render(text: string, term: string) {
    this.host.textContent = '';
    if (!term) { this.host.append(document.createTextNode(text)); return; }
    const re = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
    text.split(re).forEach(part => {
      if (part.toLowerCase() === term.toLowerCase()) {
        const mark = this.renderer.createElement('mark') as HTMLElement;
        mark.className = 'bg-yellow-200 rounded px-0.5';
        mark.textContent = part;
        this.host.append(mark);
      } else this.host.append(document.createTextNode(part));
    });
  }
}
