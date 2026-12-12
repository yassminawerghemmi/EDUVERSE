import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';

/** Vraie photo d'un sujet = image principale de l'article Wikipédia (mise en cache). */
@Injectable({ providedIn: 'root' })
export class ImageService {
  private http = inject(HttpClient);
  private cache = new Map<string, Observable<string | null>>();
  get(title: string): Observable<string | null> {
    if (!this.cache.has(title)) {
      this.cache.set(title, this.http
        .get<{ thumbnail?: { source: string } }>(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
        .pipe(map(r => r.thumbnail?.source ?? null), catchError(() => of(null)), shareReplay(1)));
    }
    return this.cache.get(title)!;
  }
}
