import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { FavoritesService } from '@core/services/favorites.service';
import { TopicService } from '@core/services/topic.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { LevelBadge } from '@shared/components/level-badge/level-badge';
import { ViewToggle } from '@shared/components/view-toggle/view-toggle';
import { Topic } from '@features/topics/models/topic.model';
import { TopicCard } from '@features/topics/components/topic-card/topic-card';

@Component({ selector: 'app-favorites-page', standalone: true, imports: [RouterLink, EmptyState, LevelBadge, ViewToggle, TopicCard], templateUrl: './favorites-page.html', styleUrl: './favorites-page.css' })
export class FavoritesPage {
  private api = inject(TopicService);
  private router = inject(Router);
  fav = inject(FavoritesService);
  all = toSignal(this.api.getTopics(), { initialValue: [] as Topic[] });
  favorites = computed(() => this.all().filter(t => this.fav.has(t.id)));
  mode = signal<'grid' | 'list'>('grid');

  open(t: Topic) { this.router.navigate(['/explore'], { queryParams: { domain: t.domainId, q: t.title } }); }
}
