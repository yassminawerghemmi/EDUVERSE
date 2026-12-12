import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { forkJoin, map } from 'rxjs';
import { TopicService } from '@core/services/topic.service';
import { UserService } from '@core/services/user.service';

/** Statistiques calculées en parallèle avec forkJoin puis transformées avec map (RxJS). */
@Component({ selector: 'app-admin-dashboard', standalone: true, templateUrl: './admin-dashboard.html', styleUrl: './admin-dashboard.css' })
export class AdminDashboard {
  private api = inject(TopicService);
  private users = inject(UserService);
  stats = toSignal(
    forkJoin({ topics: this.api.getTopics(), users: this.users.getUsers(), quizzes: this.api.getQuizzes(), domains: this.api.getDomains() }).pipe(
      map(r => ({
        topics: r.topics.length, users: r.users.length, quizzes: r.quizzes.length,
        byDomain: r.domains.map(d => ({ name: d.name, color: d.color, count: r.topics.filter(t => t.domainId === d.id).length }))
      }))),
    { initialValue: null });
  max(list: { count: number }[]) { return Math.max(1, ...list.map(x => x.count)); }
}
