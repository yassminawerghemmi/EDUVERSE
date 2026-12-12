import { Component, input, output } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Topic } from '@features/topics/models/topic.model';
import { Note } from '../../models/note.model';
import { NoteItem } from '../note-item/note-item';

@Component({ selector: 'app-note-list', standalone: true, imports: [EmptyState, NoteItem], templateUrl: './note-list.html', styleUrl: './note-list.css' })
export class NoteList {
  notes = input.required<Note[]>();
  topics = input.required<Topic[]>();
  edit = output<Note>();
  remove = output<Note>();
  open = output<Note>();
  topicOf(id: number) { return this.topics().find(t => t.id === id); }
}