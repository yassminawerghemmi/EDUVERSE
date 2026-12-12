import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';

describe('FavoritesService', () => {
  let service: FavoritesService;
  beforeEach(() => { localStorage.clear(); TestBed.configureTestingModule({}); service = TestBed.inject(FavoritesService); });

  it('ajoute puis retire un favori', () => {
    service.toggle(3); expect(service.has(3)).toBeTrue(); expect(service.count()).toBe(1);
    service.toggle(3); expect(service.has(3)).toBeFalse(); expect(service.count()).toBe(0);
  });
});
