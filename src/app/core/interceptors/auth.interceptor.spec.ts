import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from '../api.config';
import { AuthService } from '../services/auth.service';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient; let ctrl: HttpTestingController;
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()] });
    http = TestBed.inject(HttpClient); ctrl = TestBed.inject(HttpTestingController);
  });
  afterEach(() => ctrl.verify());

  it("n'ajoute pas d'en-tête si personne n'est connecté", () => {
    http.get(`${API_URL}/topics`).subscribe();
    const r = ctrl.expectOne(`${API_URL}/topics`); expect(r.request.headers.has('Authorization')).toBeFalse(); r.flush([]);
  });
  it("ajoute l'en-tête Authorization vers l'API seulement", () => {
    TestBed.inject(AuthService).guest();
    http.get(`${API_URL}/topics`).subscribe(); http.get('https://en.wikipedia.org/x').subscribe();
    const a = ctrl.expectOne(`${API_URL}/topics`); expect(a.request.headers.get('Authorization')).toMatch(/^Bearer /); a.flush([]);
    const w = ctrl.expectOne('https://en.wikipedia.org/x'); expect(w.request.headers.has('Authorization')).toBeFalse(); w.flush({});
  });
});
