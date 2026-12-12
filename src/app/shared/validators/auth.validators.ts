import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { catchError, map, of, switchMap, timer } from 'rxjs';
import { UserService } from '@core/services/user.service';

/** Refuse une valeur vide ou composée uniquement d'espaces. */
export const noWhitespace: ValidatorFn = (c: AbstractControl): ValidationErrors | null =>
  (c.value ?? '').toString().trim().length ? null : { whitespace: true };

/** Mot de passe : au moins une lettre et un chiffre. */
export const strongPassword: ValidatorFn = (c: AbstractControl): ValidationErrors | null => {
  const v = (c.value ?? '').toString();
  return /[A-Za-z]/.test(v) && /\d/.test(v) ? null : { weak: true };
};

/** Validateur de groupe : deux champs doivent être identiques. */
export function passwordMatch(a: string, b: string): ValidatorFn {
  return (g: AbstractControl): ValidationErrors | null => (g.get(a)?.value === g.get(b)?.value ? null : { mismatch: true });
}

/** Validateur asynchrone (HTTP) : l'e-mail ne doit pas déjà exister. Debounce de 400 ms avec timer + switchMap. */
export function uniqueEmail(users: UserService): AsyncValidatorFn {
  return (c: AbstractControl) => c.value
    ? timer(400).pipe(switchMap(() => users.findByEmail(c.value)), map(l => (l.length ? { emailTaken: true } : null)), catchError(() => of(null)))
    : of(null);
}
