import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_URL } from '@core/api.config';
import { Domain, Topic } from '@features/topics/models/topic.model';
import { Quiz } from '@features/quiz/models/quiz.model';

/** Accès HTTP (json-server) aux domaines, sujets et quiz : GET / POST / PATCH / DELETE. */
@Injectable({ providedIn: 'root' })
export class TopicService {
  private http = inject(HttpClient);
  getDomains(): Observable<Domain[]> { return this.http.get<Domain[]>(`${API_URL}/domains`); }
  getTopics(domainId?: number): Observable<Topic[]> {
    const params = domainId ? new HttpParams().set('domainId', domainId) : undefined;
    return this.http.get<Topic[]>(`${API_URL}/topics`, { params });
  }
  getTopic(id: number): Observable<Topic> { return this.http.get<Topic>(`${API_URL}/topics/${id}`); }
  addTopic(t: Omit<Topic, 'id'>): Observable<Topic> { return this.http.post<Topic>(`${API_URL}/topics`, t); }
  updateTopic(id: number, patch: Partial<Topic>): Observable<Topic> { return this.http.patch<Topic>(`${API_URL}/topics/${id}`, patch); }
  deleteTopic(id: number): Observable<unknown> { return this.http.delete(`${API_URL}/topics/${id}`); }
  getQuizzes(): Observable<Quiz[]> { return this.http.get<Quiz[]>(`${API_URL}/quizzes`); }
  getQuiz(topicId: number): Observable<Quiz | undefined> {
    return this.http.get<Quiz[]>(`${API_URL}/quizzes`, { params: new HttpParams().set('topicId', topicId) }).pipe(map(q => q[0]));
  }
}
