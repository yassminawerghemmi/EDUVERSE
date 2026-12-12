import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { AuthService } from '@core/services/auth.service';
import { FavoritesService } from '@core/services/favorites.service';
import { UserService } from '@core/services/user.service';
import { InitialsPipe } from '@shared/pipes/initials-pipe';
import { User } from '../../models/user.model';

/** Profil : `id` est lié au paramètre de route /admin/users/:id ; sans id → profil de l'utilisateur connecté. */
@Component({ selector: 'app-user-details', standalone: true, imports: [DatePipe, RouterLink, InitialsPipe], templateUrl: './user-details.html', styleUrl: './user-details.css' })
export class UserDetails {
  id = input<string>();
  private users = inject(UserService);
  auth = inject(AuthService);
  fav = inject(FavoritesService);
  user = toSignal(
    toObservable(this.id).pipe(switchMap(id => (id ? this.users.getUser(+id).pipe(catchError(() => of(null))) : of(this.auth.user())))),
    { initialValue: null as User | null });
  isMe = computed(() => !this.id() || +this.id()! === this.auth.user()?.id);
}
