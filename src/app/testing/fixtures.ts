import { Topic } from '@features/topics/models/topic.model';

export const makeTopic = (over: Partial<Topic> = {}): Topic => ({
  id: 1, domainId: 1, title: 'Cœur', subtitle: 'La pompe infatigable', category: 'Système cardiovasculaire', difficulty: 'facile',
  description: 'Organe musculaire qui pompe le sang.', facts: [{ label: 'Poids', value: '250–350 g' }], didYouKnow: 'Il bat 100 000 fois par jour.',
  importance: 'Il pompe le sang dans tout le corps.', color: '#c0392b', icon: '🫀', wiki: 'Heart',
  parts: [{ key: 'aorta', name: 'Aorte', desc: 'Grosse artère du corps', color: '#f4a261' }], ...over
});
