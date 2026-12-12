import { FormControl } from '@angular/forms';
import { forbiddenWords, minWords } from './note.validators';

describe('note.validators', () => {
  it('forbiddenWords détecte un mot interdit', () => {
    expect(forbiddenWords(['spam'])(new FormControl('ceci est un SPAM'))).toEqual({ forbidden: 'spam' });
    expect(forbiddenWords(['spam'])(new FormControl('bonne note'))).toBeNull();
  });
  it('minWords exige un nombre minimal de mots', () => {
    expect(minWords(3)(new FormControl('deux mots'))).toEqual({ minWords: 3 });
    expect(minWords(3)(new FormControl('trois mots ici'))).toBeNull();
  });
});
