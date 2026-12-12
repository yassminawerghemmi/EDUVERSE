import { Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';

/** Infobulle personnalisée : <button appTooltip="Texte">. */
@Directive({ selector: '[appTooltip]', standalone: true, host: { '(mouseenter)': 'show()', '(mouseleave)': 'hide()', '(click)': 'hide()' } })
export class Tooltip implements OnDestroy {
  text = input.required<string>({ alias: 'appTooltip' });
  private el = inject(ElementRef).nativeElement as HTMLElement;
  private tip?: HTMLElement;

  show() {
    if (this.tip) return;
    const t = document.createElement('div');
    t.textContent = this.text();
    t.className = 'fixed z-[100] rounded-md bg-slate-900 px-2 py-1 text-xs text-white shadow pointer-events-none';
    document.body.appendChild(t);
    const r = this.el.getBoundingClientRect();
    t.style.left = `${Math.max(4, r.left + r.width / 2 - t.offsetWidth / 2)}px`;
    t.style.top = `${r.top - t.offsetHeight - 6}px`;
    this.tip = t;
  }
  hide() { this.tip?.remove(); this.tip = undefined; }
  ngOnDestroy() { this.hide(); }
}
