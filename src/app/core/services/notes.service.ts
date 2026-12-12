import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_URL } from '@core/api.config';
import { Note } from '@features/notes/models/note.model';

/** Service partagé : l'état des notes (signal) est lu par la liste et mis à jour par le formulaire. */
@Injectable({ providedIn: 'root' })
export class NotesService {
  private http = inject(HttpClient);
  private url = `${API_URL}/notes`;
  notes = signal<Note[]>([]);

  load(userId: number) {
    this.http.get<Note[]>(this.url, { params: new HttpParams().set('userId', userId) }).subscribe(n => this.notes.set(n.reverse()));
  }
  add(n: Note): Observable<Note> { return this.http.post<Note>(this.url, n).pipe(tap(c => this.notes.update(l => [c, ...l]))); }
update(id: number, patch: Partial<Note>): Observable<Note> {
  return this.http.patch<Note>(`${this.url}/${id}`, patch).pipe(tap(u => this.notes.update(l => l.map(x => (x.id === u.id ? u : x)))));
}
  remove(id: number): Observable<unknown> { return this.http.delete(`${this.url}/${id}`).pipe(tap(() => this.notes.update(l => l.filter(x => x.id !== id)))); }




}
