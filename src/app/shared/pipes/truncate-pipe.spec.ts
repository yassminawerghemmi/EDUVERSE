import { TruncatePipe } from './truncate-pipe';

describe('TruncatePipe', () => {
  const pipe = new TruncatePipe();
  it('garde un texte court tel quel', () => expect(pipe.transform('Bonjour', 20)).toBe('Bonjour'));
  it('coupe un texte long et ajoute …', () => expect(pipe.transform('abcdefghij', 5)).toBe('abcde…'));
  it('gère null et undefined', () => { expect(pipe.transform(null)).toBe(''); expect(pipe.transform(undefined)).toBe(''); });
});
