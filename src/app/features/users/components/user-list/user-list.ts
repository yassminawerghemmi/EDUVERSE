import { Component, computed, input, output, signal } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { User } from '../../models/user.model';
import { UserCard } from '../user-card/user-card';

@Component({ selector: 'app-user-list', standalone: true, imports: [EmptyState, UserCard], templateUrl: './user-list.html', styleUrl: './user-list.css' })
export class UserList {
  users = input.required<User[]>();
  selected = output<User>();
  deleted = output<User>();
  term = signal('');
  filtered = computed(() => this.users().filter(u => (u.name + u.email).toLowerCase().includes(this.term().toLowerCase())));
}
