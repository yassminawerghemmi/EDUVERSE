import { TestBed } from '@angular/core/testing';
import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  it('est actif tant que des requêtes sont en cours', () => {
    const s = TestBed.inject(LoadingService);
    expect(s.active()).toBeFalse();
    s.start(); s.start(); expect(s.active()).toBeTrue();
    s.stop(); expect(s.active()).toBeTrue();
    s.stop(); expect(s.active()).toBeFalse();
  });
});
