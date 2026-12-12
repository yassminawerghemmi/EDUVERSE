import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { API_URL } from '@core/api.config';
import { User } from '@features/users/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private url = `${API_URL}/users`;

  user = signal<User | null>(JSON.parse(localStorage.getItem('user') ?? 'null'));
  isLoggedIn = computed(() => !!this.user());
  isAdmin = computed(() => this.user()?.role === 'admin');
  /** Faux jeton (démo) ajouté par l'intercepteur HTTP. */
  token = computed(() => { const u = this.user(); return u ? btoa(`${u.email}:${u.id ?? 0}`) : null; });

  login(email: string, password: string): Observable<boolean> {
    const params = new HttpParams().set('email', email).set('password', password);
    return this.http.get<User[]>(this.url, { params }).pipe(tap(u => u[0] && this.save(u[0])), map(u => !!u[0]));
  }
  register(data: { name: string; email: string; password: string }): Observable<User> {
    return this.http.post<User>(this.url, { ...data, role: 'user', createdAt: new Date().toISOString() }).pipe(tap(u => this.save(u)));
  }
  /** Connexion « Google » simulée (front-end uniquement). */
  guest() { this.save({ name: 'Invité Google', email: 'invite@gmail.com', role: 'user' }); }
  logout() { this.user.set(null); localStorage.removeItem('user'); }

  private save(u: User) {
    const { password, ...safe } = u; // on ne garde jamais le mot de passe
    this.user.set(safe); localStorage.setItem('user', JSON.stringify(safe));
  }
}
