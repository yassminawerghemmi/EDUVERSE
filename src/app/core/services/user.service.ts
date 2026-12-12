import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '@core/api.config';
import { User } from '@features/users/models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private url = `${API_URL}/users`;
  getUsers(): Observable<User[]> { return this.http.get<User[]>(this.url); }
  getUser(id: number): Observable<User> { return this.http.get<User>(`${this.url}/${id}`); }
  findByEmail(email: string): Observable<User[]> { return this.http.get<User[]>(this.url, { params: new HttpParams().set('email', email) }); }
  deleteUser(id: number): Observable<unknown> { return this.http.delete(`${this.url}/${id}`); }
}
