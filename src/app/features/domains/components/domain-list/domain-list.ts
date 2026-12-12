import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { TopicService } from '@core/services/topic.service';
import { Domain } from '@features/topics/models/topic.model';
import { DomainCard } from '../domain-card/domain-card';

@Component({ selector: 'app-domain-list', standalone: true, imports: [DomainCard], templateUrl: './domain-list.html', styleUrl: './domain-list.css' })
export class DomainList {
  private api = inject(TopicService);
  private router = inject(Router);

  domains = toSignal(this.api.getDomains(), { initialValue: [] as Domain[] });
  page = signal(1);
  pageSize = 4;
  totalPages = computed(() => Math.max(1, Math.ceil(this.domains().length / this.pageSize)));
  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));
  visible = computed(() => this.domains().slice((this.page() - 1) * this.pageSize, this.page() * this.pageSize));

  go(p: number) { this.page.set(Math.min(Math.max(1, p), this.totalPages())); }
  open(d: Domain) { this.router.navigate(['/explore'], { queryParams: { domain: d.id } }); }
}