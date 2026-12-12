import { Pipe, PipeTransform } from '@angular/core';
import { Topic } from '@features/topics/models/topic.model';

@Pipe({ name: 'filterTopics', standalone: true })
export class FilterTopicsPipe implements PipeTransform {
  transform(list: Topic[], text = '', difficulty = ''): Topic[] {
    const t = text.toLowerCase().trim();
    return list.filter(x => (!difficulty || x.difficulty === difficulty) &&
      (!t || x.title.toLowerCase().includes(t) || x.description.toLowerCase().includes(t) || x.category.toLowerCase().includes(t)));
  }
}
