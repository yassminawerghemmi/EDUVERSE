import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@core/services/auth.service';
import { AuthShell } from '@shared/components/auth-shell/auth-shell';
import { AuthField } from '@shared/components/auth-field/auth-field';

@Component({ selector: 'app-login', standalone: true, imports: [ReactiveFormsModule, RouterLink, AuthShell, AuthField], templateUrl: './login.html', styleUrl: './login.css' })
export class Login {
  private fb = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
  emailMessages = { required: 'Adresse e-mail requise', email: 'Adresse e-mail invalide' };
  passwordMessages = { required: 'Mot de passe requis', minlength: '6 caractères minimum' };
  error = signal('');
  info = signal('');
  busy = signal(false);

  submit() {
    this.error.set(''); this.info.set('');
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.busy.set(true);
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: ok => {
        this.busy.set(false);
        if (ok) { this.toastr.success(`Bienvenue ${this.auth.user()?.name} !`); this.router.navigate(['/domains']); }
        else this.error.set('E-mail ou mot de passe incorrect');
      },
      error: () => this.busy.set(false)
    });
  }
  forgot() {
    const e = this.form.controls.email; e.markAsTouched();
    if (e.invalid) this.error.set("Saisis d'abord une adresse e-mail valide."); else this.info.set(`Un lien de réinitialisation a été envoyé à ${e.value} (démo).`);
  }
  google() { this.auth.guest(); this.toastr.info('Connecté en tant qu\'invité Google (simulation)'); this.router.navigate(['/domains']); }
}
