import { makeTopic } from '../../testing/fixtures';
import { FilterTopicsPipe } from './filter-topics-pipe';

describe('FilterTopicsPipe', () => {
  const pipe = new FilterTopicsPipe();
  const list = [makeTopic(), makeTopic({ id: 2, title: 'Cerveau', difficulty: 'moyen', description: 'Centre de commande', category: 'Système nerveux' })];
  it('sans filtre retourne tout', () => expect(pipe.transform(list).length).toBe(2));
  it('filtre par texte (insensible à la casse)', () => expect(pipe.transform(list, 'CERV').map(t => t.id)).toEqual([2]));
  it('filtre par difficulté', () => expect(pipe.transform(list, '', 'facile').map(t => t.id)).toEqual([1]));
  it('combine texte et difficulté', () => expect(pipe.transform(list, 'cerveau', 'facile')).toEqual([]));
});
