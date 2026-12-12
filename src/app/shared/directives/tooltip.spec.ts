import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Tooltip } from './tooltip.directive';

@Component({ standalone: true, imports: [Tooltip], template: `<button appTooltip="Aide">?</button>` })
class Host {}

describe('Tooltip', () => {
  it("affiche puis retire l'infobulle", () => {
    const f = TestBed.createComponent(Host); f.detectChanges();
    const btn = (f.nativeElement as HTMLElement).querySelector('button')!;
    btn.dispatchEvent(new Event('mouseenter'));
    expect(document.body.textContent).toContain('Aide');
    btn.dispatchEvent(new Event('mouseleave'));
    expect(document.body.textContent).not.toContain('Aide');
  });
});
