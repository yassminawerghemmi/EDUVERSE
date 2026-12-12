import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DifficultyBadgeDirective } from './difficulty-badge.directive';

@Component({ standalone: true, imports: [DifficultyBadgeDirective], template: `<span [appDifficultyBadge]="level">x</span>` })
class Host { level = 'difficile'; }

describe('DifficultyBadgeDirective', () => {
  it('applique la couleur du niveau', () => {
    const f = TestBed.createComponent(Host); f.detectChanges();
    expect((f.nativeElement as HTMLElement).querySelector('span')!.className).toContain('bg-red-100');
  });
});
