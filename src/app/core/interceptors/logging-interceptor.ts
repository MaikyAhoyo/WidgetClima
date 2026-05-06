import { HttpInterceptorFn } from '@angular/common/http';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(`[HTTP GET] Petición enviada a: ${req.urlWithParams}`);
  return next(req);
};
