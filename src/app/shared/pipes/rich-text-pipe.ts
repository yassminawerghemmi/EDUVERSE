import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'richText', standalone: true })
export class RichTextPipe implements PipeTransform {
  transform(v: string | null | undefined): string {
    const esc = (v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return esc
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/__(.+?)__/g, '<u>$1</u>')
      .replace(/_(.+?)_/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
  }
}