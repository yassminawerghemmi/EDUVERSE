import { Component, computed, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

/** Champ de formulaire stylé (icône, œil pour le mot de passe, message d'erreur) relié à un FormControl. */
@Component({ selector: 'app-auth-field', standalone: true, imports: [ReactiveFormsModule], templateUrl: './auth-field.html', styleUrl: './auth-field.css' })
export class AuthField {
  control = input.required<FormControl<string>>();
  type = input<'text' | 'email' | 'password'>('text');
  placeholder = input('');
  icon = input<'mail' | 'lock' | 'user'>('mail');
  messages = input<Record<string, string>>({});
  groupError = input('');
  show = signal(false);
  inputType = computed(() => (this.type() === 'password' && this.show() ? 'text' : this.type()));

  errorText(): string {
    const c = this.control();
    if (!c.touched) return '';
    if (c.pending) return 'Vérification…';
    const key = Object.keys(c.errors ?? {})[0];
    if (key) return this.messages()[key] ?? 'Valeur invalide';
    return this.groupError();
  }
}
