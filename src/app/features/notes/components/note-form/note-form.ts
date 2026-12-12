import { Component, ElementRef, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@core/services/auth.service';
import { NotesService } from '@core/services/notes.service';
import { Topic } from '@features/topics/models/topic.model';
import { noWhitespace } from '@shared/validators/auth.validators';
import { forbiddenWords, minWords } from '@shared/validators/note.validators';
import { Note } from '../../models/note.model';

@Component({ selector: 'app-note-form', standalone: true, imports: [ReactiveFormsModule], templateUrl: './note-form.html', styleUrl: './note-form.css' })
export class NoteForm {
  topics = input.required<Topic[]>();
  editing = input<Note | null>(null);
  finished = output<void>();

  notes = inject(NotesService);
  private fb = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  private toastr = inject(ToastrService);

  area = viewChild<ElementRef<HTMLTextAreaElement>>('area');
  tags = signal<string[]>([]);
  tagInput = signal('');

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3), noWhitespace]],
    topicId: [0, [Validators.min(1)]],
    content: ['', [Validators.required, minWords(3), forbiddenWords(['spam', 'xxx'])]]
  });

  constructor() {
    // Quand on clique sur « Modifier », le formulaire se remplit avec la note
    effect(() => {
      const n = this.editing();
      untracked(() => { if (n) { this.form.reset({ title: n.title, topicId: n.topicId, content: n.content }); this.tags.set(n.tags ?? []); } });
    });
  }

  wordCount() { return this.form.controls.content.value.trim().split(/\s+/).filter(Boolean).length; }

  addTag() {
    const t = this.tagInput().trim().replace(/^#/, '');
    if (t && !this.tags().includes(t) && this.tags().length < 5) this.tags.update(l => [...l, t]);
    this.tagInput.set('');
  }
  removeTag(t: string) { this.tags.update(l => l.filter(x => x !== t)); }

  /** Met la sélection en gras / italique / souligné, ou ajoute une puce. */
  format(marker: string) {
    const el = this.area()?.nativeElement; if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const sel = value.slice(s, e) || 'texte';
    const next = marker === '• ' ? `${value.slice(0, s)}• ${sel}${value.slice(e)}` : `${value.slice(0, s)}${marker}${sel}${marker}${value.slice(e)}`;
    this.form.controls.content.setValue(next); this.form.controls.content.markAsDirty(); el.focus();
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const data = { ...this.form.getRawValue(), tags: this.tags() };
    const edited = this.editing();
    if (edited?.id != null) {
      this.notes.update(edited.id, data).subscribe(() => { this.toastr.success('Note modifiée'); this.cancel(); });
    } else {
      this.notes.add({ ...data, userId: this.auth.user()?.id ?? 0, createdAt: new Date().toISOString() }).subscribe(() => { this.toastr.success('Note ajoutée'); this.clear(); });
    }
  }
  cancel() { this.clear(); this.finished.emit(); }
  private clear() { this.form.reset({ title: '', topicId: 0, content: '' }); this.tags.set([]); this.tagInput.set(''); }
}