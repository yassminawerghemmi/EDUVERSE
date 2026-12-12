import { Component, ElementRef, input, model, output, viewChild } from '@angular/core';
import { Domain, Topic } from '../../models/topic.model';
import { TopicCard } from '../topic-card/topic-card';

@Component({ selector: 'app-topic-library', standalone: true, imports: [TopicCard], templateUrl: './topic-library.html', styleUrl: './topic-library.css' })
export class TopicLibrary {
  domains = input.required<Domain[]>();
  domainId = input(1);
  topics = input.required<Topic[]>();
  selectedId = input(0);
  search = input('');
  difficulty = model('');
  domainChange = output<number>();
  topicSelected = output<Topic>();

  track = viewChild<ElementRef<HTMLDivElement>>('track');
scroll(dir: number) { this.track()?.nativeElement.scrollBy({ left: dir * 336, behavior: 'smooth' }); }}