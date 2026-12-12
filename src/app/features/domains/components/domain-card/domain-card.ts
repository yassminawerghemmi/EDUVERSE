import { Component, input, output } from '@angular/core';
import { Domain } from '@features/topics/models/topic.model';
import { DomainIllustration } from '../domain-illustration/domain-illustration';

/** Composant imbriqué : reçoit le domaine (input) et prévient le parent du choix (output). */
@Component({ selector: 'app-domain-card', standalone: true, imports: [DomainIllustration], templateUrl: './domain-card.html', styleUrl: './domain-card.css' })
export class DomainCard {
  domain = input.required<Domain>();
  chosen = output<Domain>();
}
