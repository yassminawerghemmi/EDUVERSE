import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@core/services/auth.service';
import { UserService } from '@core/services/user.service';
import { AuthShell } from '@shared/components/auth-shell/auth-shell';
import { AuthField } from '@shared/components/auth-field/auth-field';
import { noWhitespace, passwordMatch, strongPassword, uniqueEmail } from '@shared/validators/auth.validators';

@Component({ selector: 'app-register', standalone: true, imports: [ReactiveFormsModule, RouterLink, AuthShell, AuthField], templateUrl: './register.html', styleUrl: './register.css' })
export class Register {
  private fb = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  private users = inject(UserService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), noWhitespace]],
    email: ['', { validators: [Validators.required, Validators.email], asyncValidators: [uniqueEmail(this.users)] }],
    password: ['', [Validators.required, Validators.minLength(6), strongPassword]],
    confirm: ['', Validators.required]
  }, { validators: passwordMatch('password', 'confirm') });

  nameMessages = { required: 'Nom requis', minlength: '3 caractères minimum', whitespace: 'Nom invalide' };
  emailMessages = { required: 'Adresse e-mail requise', email: 'Adresse e-mail invalide', emailTaken: 'Cet e-mail est déjà utilisé' };
  passwordMessages = { required: 'Mot de passe requis', minlength: '6 caractères minimum', weak: 'Au moins une lettre et un chiffre' };
  confirmMessages = { required: 'Confirmation requise' };
  busy = signal(false);

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.busy.set(true);
    const { name, email, password } = this.form.getRawValue();
    this.auth.register({ name, email, password }).subscribe({
      next: () => { this.busy.set(false); this.toastr.success('Compte créé avec succès'); this.router.navigate(['/domains']); },
      error: () => this.busy.set(false)
    });
  }
}
