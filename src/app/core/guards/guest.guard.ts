import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

/** Empêche un utilisateur déjà connecté de revenir sur /login ou /register. */
export const guestGuard: CanActivateFn = () => inject(AuthService).isLoggedIn() ? inject(Router).createUrlTree(['/domains']) : true;
