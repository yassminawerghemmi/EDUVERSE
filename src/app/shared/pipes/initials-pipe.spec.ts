import { InitialsPipe } from './initials-pipe';

describe('InitialsPipe', () => {
  const pipe = new InitialsPipe();
  it('retourne les deux initiales', () => expect(pipe.transform('Marwa Ben Ali')).toBe('MB'));
  it('gère un seul mot', () => expect(pipe.transform('admin')).toBe('A'));
  it('gère une valeur vide', () => expect(pipe.transform('')).toBe(''));
});
