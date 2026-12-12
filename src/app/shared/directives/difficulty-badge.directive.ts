import { Directive, ElementRef, effect, inject, input } from '@angular/core';

/** Colore un badge selon le niveau : facile (vert), moyen (orange), difficile (rouge). */
@Directive({ selector: '[appDifficultyBadge]', standalone: true })
export class DifficultyBadgeDirective {
  level = input('facile', { alias: 'appDifficultyBadge' });
  private el = inject(ElementRef).nativeElement as HTMLElement;
  constructor() {
    effect(() => {
      const c: Record<string, string> = { facile: 'bg-green-100 text-green-700', moyen: 'bg-amber-100 text-amber-700', difficile: 'bg-red-100 text-red-700' };
      this.el.className = 'px-2 py-0.5 rounded-full text-xs font-semibold ' + (c[this.level()] ?? c['facile']);
    });
  }
}
