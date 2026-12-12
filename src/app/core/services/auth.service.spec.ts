import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService; let http: HttpTestingController;
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(AuthService); http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('connecte un utilisateur et ne conserve pas son mot de passe', () => {
    let ok = false;
    service.login('test@edu.com', '123456').subscribe(r => (ok = r));
    const req = http.expectOne(r => r.url.endsWith('/users'));
    expect(req.request.params.get('email')).toBe('test@edu.com');
    req.flush([{ id: 1, name: 'Marwa', email: 'test@edu.com', password: '123456', role: 'user' }]);
    expect(ok).toBeTrue(); expect(service.isLoggedIn()).toBeTrue(); expect(service.isAdmin()).toBeFalse();
    expect(service.user()?.password).toBeUndefined(); expect(service.token()).toBeTruthy();
  });
  it('reconnaît un administrateur', () => {
    service.login('admin@edu.com', 'admin123').subscribe();
    http.expectOne(r => r.url.endsWith('/users')).flush([{ id: 2, name: 'Admin', email: 'admin@edu.com', role: 'admin' }]);
    expect(service.isAdmin()).toBeTrue();
  });
  it('retourne false si les identifiants sont faux', () => {
    let ok = true;
    service.login('x@x.com', 'bad').subscribe(r => (ok = r));
    http.expectOne(r => r.url.endsWith('/users')).flush([]);
    expect(ok).toBeFalse(); expect(service.isLoggedIn()).toBeFalse();
  });
  it('déconnecte', () => { service.guest(); expect(service.isLoggedIn()).toBeTrue(); service.logout(); expect(service.user()).toBeNull(); });
});
