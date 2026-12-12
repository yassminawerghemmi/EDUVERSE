import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RichTextPipe } from '@shared/pipes/rich-text-pipe';
import { Topic } from '@features/topics/models/topic.model';
import { Note } from '../../models/note.model';

@Component({ selector: 'app-note-item', standalone: true, imports: [DatePipe, RichTextPipe], templateUrl: './note-item.html', styleUrl: './note-item.css' })
export class NoteItem {
  note = input.required<Note>();
  topic = input<Topic>();
  edit = output<Note>();
  remove = output<Note>();
  open = output<Note>();
  color = computed(() => this.topic()?.color ?? '#3b82f6');
  words = computed(() => this.note().content.trim().split(/\s+/).filter(Boolean).length);
}