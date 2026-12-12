import { Component, OnInit, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@core/services/auth.service';
import { NotesService } from '@core/services/notes.service';
import { TopicService } from '@core/services/topic.service';
import { HasUnsavedChanges } from '@core/guards/unsaved-changes.guard';
import { Topic } from '@features/topics/models/topic.model';
import { Note } from '../../models/note.model';
import { NoteForm } from '../note-form/note-form';
import { NoteList } from '../note-list/note-list';

@Component({ selector: 'app-notes-page', standalone: true, imports: [NoteForm, NoteList], templateUrl: './notes-page.html', styleUrl: './notes-page.css' })
export class NotesPage implements OnInit, HasUnsavedChanges {
  private api = inject(TopicService);
  private auth = inject(AuthService);
  private toastr = inject(ToastrService);
  private router = inject(Router);
  notesService = inject(NotesService);

  topics = toSignal(this.api.getTopics(), { initialValue: [] as Topic[] });
  noteForm = viewChild(NoteForm);
  editing = signal<Note | null>(null);
  filterTopic = signal(0);
  order = signal<'desc' | 'asc'>('desc');

  visible = computed(() => {
    const f = this.filterTopic();
    const list = this.notesService.notes().filter(n => !f || n.topicId === f);
    return [...list].sort((a, b) => (this.order() === 'desc' ? b.createdAt.localeCompare(a.createdAt) : a.createdAt.localeCompare(b.createdAt)));
  });
  lastEdit = computed(() => {
    const last = this.notesService.notes().map(n => n.createdAt).sort().at(-1);
    if (!last) return '—';
    const d = new Date(last);
    return d.toDateString() === new Date().toDateString() ? "aujourd'hui" : d.toLocaleDateString('fr-FR');
  });

  ngOnInit() { this.notesService.load(this.auth.user()?.id ?? 0); }
  hasUnsavedChanges() { return this.noteForm()?.form.dirty ?? false; }
  focusForm() { document.getElementById('note-title')?.focus(); }
  remove(n: Note) { if (n.id != null) this.notesService.remove(n.id).subscribe(() => this.toastr.info('Note supprimée')); }
  open(n: Note) {
    const t = this.topics().find(x => x.id === n.topicId);
    if (t) this.router.navigate(['/explore'], { queryParams: { domain: t.domainId, q: t.title } });
  }
}