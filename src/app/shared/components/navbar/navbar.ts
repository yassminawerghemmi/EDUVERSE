import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { AuthService } from '@core/services/auth.service';
import { FavoritesService } from '@core/services/favorites.service';
import { InitialsPipe } from '../../pipes/initials-pipe';
import { Logo } from '../logo/logo';

@Component({ selector: 'app-navbar', standalone: true, imports: [RouterLink, RouterLinkActive, ReactiveFormsModule, InitialsPipe, Logo], templateUrl: './navbar.html', styleUrl: './navbar.css' })
export class Navbar {
  auth = inject(AuthService);
  fav = inject(FavoritesService);
  private router = inject(Router);
  search = new FormControl('', { nonNullable: true });

  constructor() {
    // RxJS : on attend 400 ms de pause dans la frappe avant de lancer la recherche
    this.search.valueChanges.pipe(debounceTime(400), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe(q => this.router.navigate(['/explore'], { queryParams: { q: q || null }, queryParamsHandling: 'merge' }));
  }
  logout() { this.auth.logout(); this.router.navigate(['/login']); }
}
