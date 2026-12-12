export interface Domain { id: number; name: string; icon: string; color: string; tagline?: string; }
export interface Fact { label: string; value: string; }
export interface Part { key: string; name: string; desc: string; color: string; nodes?: string[]; }
export type Difficulty = 'facile' | 'moyen' | 'difficile';

export interface Topic {
  id: number;
  domainId: number;
  title: string;
  subtitle: string;
  category: string;
  difficulty: Difficulty;
  description: string;
  facts: Fact[];
  didYouKnow: string;
  importance: string;
  color: string;
  icon: string;
  wiki: string;
  parts: Part[];
  model?: string;
  glb?: string;
  focus?: string[];
  pad?: number;
  credit?: string;
}
