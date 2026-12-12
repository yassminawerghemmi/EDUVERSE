import { Injectable, computed, signal } from '@angular/core';

/** Compte les requêtes HTTP en cours (Signals) pour afficher la barre de chargement. */
@Injectable({ providedIn: 'root' })
export class LoadingService {
  private count = signal(0);
  active = computed(() => this.count() > 0);
  start() { this.count.update(c => c + 1); }
  stop() { this.count.update(c => Math.max(0, c - 1)); }
}
