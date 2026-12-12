import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function forbiddenWords(words: string[]): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null => {
    const v = (c.value ?? '').toString().toLowerCase();
    const found = words.find(w => v.includes(w.toLowerCase()));
    return found ? { forbidden: found } : null;
  };
}

export function minWords(n: number): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null =>
    (c.value ?? '').toString().trim().split(/\s+/).filter(Boolean).length >= n ? null : { minWords: n };
}
