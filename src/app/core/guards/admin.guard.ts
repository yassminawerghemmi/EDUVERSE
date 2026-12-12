import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '@core/services/auth.service';

export const adminGuard: CanActivateFn = () => {
  if (inject(AuthService).isAdmin()) return true;
  inject(ToastrService).warning('Accès réservé aux administrateurs', 'Accès refusé');
  return inject(Router).createUrlTree(['/domains']);
};
