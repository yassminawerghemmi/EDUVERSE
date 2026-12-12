import { Component, input, output } from '@angular/core';
import { Part } from '../../models/topic.model';

/** Liste des composants internes : survol / clic synchronisés avec le modèle 3D via le parent. */
@Component({ selector: 'app-parts-list', standalone: true, templateUrl: './parts-list.html', styleUrl: './parts-list.css' })
export class PartsList {
  parts = input.required<Part[]>();
  active = input(-1);
  hovered = output<number>();
  picked = output<number>();
}
