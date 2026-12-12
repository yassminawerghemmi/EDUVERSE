import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@core/services/auth.service';
import { UserService } from '@core/services/user.service';
import { UserList } from '@features/users/components/user-list/user-list';
import { User } from '@features/users/models/user.model';

@Component({ selector: 'app-admin-users', standalone: true, imports: [UserList], templateUrl: './admin-users.html', styleUrl: './admin-users.css' })
export class AdminUsers {
  private service = inject(UserService);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private auth = inject(AuthService);
  users = signal<User[]>([]);

  constructor() { this.service.getUsers().subscribe(u => this.users.set(u)); }
  open(u: User) { this.router.navigate(['/admin/users', u.id]); }
  remove(u: User) {
    if (u.id === this.auth.user()?.id) { this.toastr.warning('Tu ne peux pas supprimer ton propre compte'); return; }
    if (!confirm(`Supprimer ${u.name} ?`)) return;
    this.service.deleteUser(u.id!).subscribe(() => { this.users.update(l => l.filter(x => x.id !== u.id)); this.toastr.warning('Utilisateur supprimé'); });
  }
}
