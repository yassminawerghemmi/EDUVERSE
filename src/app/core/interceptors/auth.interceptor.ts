import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '@core/api.config';
import { AuthService } from '@core/services/auth.service';

/** Ajoute l'en-tête Authorization aux requêtes vers l'API (pas vers Wikipédia). */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  return next(token && req.url.startsWith(API_URL) ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req);
};
