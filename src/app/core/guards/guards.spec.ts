import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../services/auth.service';
import { adminGuard } from './admin.guard';
import { authGuard } from './auth.guard';
import { guestGuard } from './guest.guard';
import { unsavedChangesGuard } from './unsaved-changes.guard';

describe('guards', () => {
  const route = {} as ActivatedRouteSnapshot, state = {} as RouterStateSnapshot;
  const run = (g: typeof authGuard) => TestBed.runInInjectionContext(() => g(route, state));
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting(), { provide: ToastrService, useValue: { warning: () => {} } }] });
  });

  it('authGuard redirige vers /login si non connecté', () => {
    const r = run(authGuard) as UrlTree; expect(r.toString()).toBe('/login');
  });
  it('authGuard laisse passer un utilisateur connecté', () => { TestBed.inject(AuthService).guest(); expect(run(authGuard)).toBeTrue(); });
  it('guestGuard redirige un utilisateur connecté vers /domains', () => {
    TestBed.inject(AuthService).guest(); expect((run(guestGuard) as UrlTree).toString()).toBe('/domains');
  });
  it('adminGuard refuse un simple utilisateur', () => { TestBed.inject(AuthService).guest(); expect(run(adminGuard) instanceof UrlTree).toBeTrue(); });
  it('unsavedChangesGuard laisse partir si aucun changement', () => {
    expect(TestBed.runInInjectionContext(() => unsavedChangesGuard({ hasUnsavedChanges: () => false }, route, state, state))).toBeTrue();
  });
});
