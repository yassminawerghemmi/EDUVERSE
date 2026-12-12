import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { FavoritesService } from '@core/services/favorites.service';
import { ImageService } from '@core/services/image.service';
import { Fact, Topic } from '../../models/topic.model';
import { FactItem } from '../fact-item/fact-item';

@Component({ selector: 'app-topic-detail', standalone: true, imports: [RouterLink, FactItem], templateUrl: './topic-detail.html', styleUrl: './topic-detail.css' })
export class TopicDetail {
  topic = input.required<Topic>();
  fav = inject(FavoritesService);
  private images = inject(ImageService);
  lesson = signal(false);
  icons = ['↔', '⚖', '⏱', '◎'];
  image = toSignal(toObservable(this.topic).pipe(switchMap(t => this.images.get(t.wiki))), { initialValue: null });
  facts = computed<Fact[]>(() => [...this.topic().facts, { label: 'Catégorie', value: this.topic().category }]);
}
