import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';
import { API_URL } from '@core/api.config';

/** Affiche un toast (ngx-toastr) quand l'API répond par une erreur. */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);
  return next(req).pipe(catchError((e: HttpErrorResponse) => {
    if (req.url.startsWith(API_URL)) toastr.error(e.status === 0 ? 'Serveur injoignable : lance « npm run api »' : `Erreur ${e.status}`, 'API');
    return throwError(() => e);
  }));
};
