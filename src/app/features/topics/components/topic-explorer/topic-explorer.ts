import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { TopicService } from '@core/services/topic.service';
import { FilterTopicsPipe } from '@shared/pipes/filter-topics-pipe';
import { Domain, Topic } from '../../models/topic.model';
import { PartsList } from '../parts-list/parts-list';
import { TopicDetail } from '../topic-detail/topic-detail';
import { TopicLibrary } from '../topic-library/topic-library';
import { TopicViewer } from '../topic-viewer/topic-viewer';

/** Interface d'apprentissage : orchestre 4 composants enfants (liste des composants, viewer 3D, bibliothèque, fiche) avec des Signals. */
@Component({
  selector: 'app-topic-explorer', standalone: true,
  imports: [FilterTopicsPipe, PartsList, TopicDetail, TopicLibrary, TopicViewer],
  templateUrl: './topic-explorer.html', styleUrl: './topic-explorer.css'
})
export class TopicExplorer {
  private api = inject(TopicService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  domains = toSignal(this.api.getDomains(), { initialValue: [] as Domain[] });
  domainId = signal(1);
  search = signal('');
  difficulty = signal('');
  // switchMap annule la requête précédente si on change de domaine rapidement
  topics = toSignal(toObservable(this.domainId).pipe(switchMap(id => this.api.getTopics(id))), { initialValue: [] as Topic[] });
  selected = signal<Topic | null>(null);
  hover = signal(-1);
  pinned = signal(-1);
  active = computed(() => (this.hover() >= 0 ? this.hover() : this.pinned()));

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(p => {
      this.domainId.set(+(p.get('domain') ?? 1));
      this.search.set(p.get('q') ?? '');
    });
    effect(() => { const t = this.topics(); untracked(() => this.select(t[0] ?? null)); });
  }

  setDomain(id: number) { this.router.navigate([], { queryParams: { domain: id }, queryParamsHandling: 'merge' }); }
  select(t: Topic | null) { this.selected.set(t); this.hover.set(-1); this.pinned.set(-1); }
  pick(i: number) { this.pinned.update(p => (p === i ? -1 : i)); }
}
