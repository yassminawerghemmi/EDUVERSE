import { Component } from '@angular/core';
import { Logo } from '../logo/logo';

/** Mise en page des écrans de connexion / inscription : le formulaire est projeté avec <ng-content>. */
@Component({ selector: 'app-auth-shell', standalone: true, imports: [Logo], templateUrl: './auth-shell.html', styleUrl: './auth-shell.css' })
export class AuthShell {}
