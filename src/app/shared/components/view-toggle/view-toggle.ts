import { Component, model } from '@angular/core';
import { Tooltip } from '@shared/directives/tooltip.directive';

/** Bascule grille / liste : `mode` est une liaison bidirectionnelle (model signal) → [(mode)]. */
@Component({ selector: 'app-view-toggle', standalone: true, imports: [Tooltip], templateUrl: './view-toggle.html', styleUrl: './view-toggle.css' })
export class ViewToggle { mode = model<'grid' | 'list'>('grid'); }
