import { Injectable, computed, effect, signal } from '@angular/core';

/** Service partagé : favoris utilisés par la navbar, les cartes, le détail et la page Favoris. */
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  ids = signal<number[]>(JSON.parse(localStorage.getItem('favs') ?? '[]'));
  count = computed(() => this.ids().length);
  constructor() { effect(() => localStorage.setItem('favs', JSON.stringify(this.ids()))); }
  has(id: number) { return this.ids().includes(id); }
  toggle(id: number) { this.ids.update(l => (l.includes(id) ? l.filter(x => x !== id) : [...l, id])); }
}
