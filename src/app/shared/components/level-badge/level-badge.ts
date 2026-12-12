import { Component, input } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { DifficultyBadgeDirective } from '@shared/directives/difficulty-badge.directive';

@Component({ selector: 'app-level-badge', standalone: true, imports: [TitleCasePipe, DifficultyBadgeDirective], templateUrl: './level-badge.html', styleUrl: './level-badge.css' })
export class LevelBadge { level = input.required<string>(); }
