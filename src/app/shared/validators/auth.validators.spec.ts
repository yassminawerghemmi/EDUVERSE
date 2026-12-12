import { FormControl, FormGroup } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { UserService } from '@core/services/user.service';
import { noWhitespace, passwordMatch, strongPassword, uniqueEmail } from './auth.validators';

describe('auth.validators', () => {
  it('noWhitespace refuse les espaces seuls', () => {
    expect(noWhitespace(new FormControl('   '))).toEqual({ whitespace: true });
    expect(noWhitespace(new FormControl('Marwa'))).toBeNull();
  });
  it('strongPassword exige une lettre et un chiffre', () => {
    expect(strongPassword(new FormControl('abcdef'))).toEqual({ weak: true });
    expect(strongPassword(new FormControl('123456'))).toEqual({ weak: true });
    expect(strongPassword(new FormControl('abc123'))).toBeNull();
  });
  it('passwordMatch compare deux champs', () => {
    const g = new FormGroup({ a: new FormControl('x1'), b: new FormControl('x2') });
    expect(passwordMatch('a', 'b')(g)).toEqual({ mismatch: true });
    g.get('b')!.setValue('x1');
    expect(passwordMatch('a', 'b')(g)).toBeNull();
  });
  it('uniqueEmail détecte un e-mail déjà utilisé (asynchrone)', done => {
    const users = { findByEmail: (e: string) => of(e === 'test@edu.com' ? [{ name: 'M', email: e, role: 'user' }] : []) } as unknown as UserService;
    (uniqueEmail(users)(new FormControl('test@edu.com')) as Observable<unknown>).subscribe(r => { expect(r).toEqual({ emailTaken: true }); done(); });
  });
  it('uniqueEmail accepte un nouvel e-mail', done => {
    const users = { findByEmail: () => of([]) } as unknown as UserService;
    (uniqueEmail(users)(new FormControl('new@edu.com')) as Observable<unknown>).subscribe(r => { expect(r).toBeNull(); done(); });
  });
});
