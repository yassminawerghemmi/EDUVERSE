import { Component, input } from '@angular/core';
import { Fact } from '../../models/topic.model';

@Component({ selector: 'app-fact-item', standalone: true, templateUrl: './fact-item.html', styleUrl: './fact-item.css' })
export class FactItem {
  fact = input.required<Fact>();
  icon = input('◎');
}
