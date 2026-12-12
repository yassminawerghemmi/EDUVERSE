import { Component, input } from '@angular/core';

/** Illustration SVG d'un domaine (1 = anatomie, 2 = biologie, autre = informatique). */
@Component({ selector: 'app-domain-illustration', standalone: true, templateUrl: './domain-illustration.html', styleUrl: './domain-illustration.css' })
export class DomainIllustration { id = input.required<number>(); }
