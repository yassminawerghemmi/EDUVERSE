import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Highlight } from './highlight';

@Component({ standalone: true, imports: [Highlight], template: `<p appHighlight [text]="text" [term]="term"></p>` })
class Host { text = 'Bonjour le monde'; term = 'le'; }

describe('Highlight', () => {
  it('entoure le terme recherché avec <mark>', () => {
    const f = TestBed.createComponent(Host); f.detectChanges();
    const marks = (f.nativeElement as HTMLElement).querySelectorAll('mark');
    expect(marks.length).toBe(1);
    expect(marks[0].textContent).toBe('le');
  });
  it("n'ajoute aucun <mark> sans terme", () => {
    const f = TestBed.createComponent(Host); f.componentInstance.term = ''; f.detectChanges();
    expect((f.nativeElement as HTMLElement).querySelectorAll('mark').length).toBe(0);
  });
});
