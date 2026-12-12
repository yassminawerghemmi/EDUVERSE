import { Component, inject, input, output } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { FavoritesService } from '@core/services/favorites.service';
import { ImageService } from '@core/services/image.service';
import { Highlight } from '@shared/directives/highlight';
import { HoverZoomDirective } from '@shared/directives/hover-zoom.directive';
import { Tooltip } from '@shared/directives/tooltip.directive';
import { LevelBadge } from '@shared/components/level-badge/level-badge';
import { TruncatePipe } from '@shared/pipes/truncate-pipe';
import { Topic } from '../../models/topic.model';

/** Carte d'un sujet : composant imbriqué (input topic → output selected) qui utilise le service partagé des favoris. */
@Component({
  selector: 'app-topic-card', standalone: true,
  imports: [Highlight, HoverZoomDirective, Tooltip, LevelBadge, TruncatePipe],
  templateUrl: './topic-card.html', styleUrl: './topic-card.css'
})
export class TopicCard {
  topic = input.required<Topic>();
  active = input(false);
  search = input('');
  selected = output<Topic>();

  fav = inject(FavoritesService);
  private images = inject(ImageService);
  image = toSignal(toObservable(this.topic).pipe(switchMap(t => this.images.get(t.wiki))), { initialValue: null });
}
