import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('access_token');
  const transaction = localStorage.getItem('transaction');
  const headers: Record<string, string> = {};
  // Si no hay token, no se agrega el header de autorización
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  // Si hay un transaction, se agrega el header de transacción
  if (transaction) {
    headers['Transaction'] = transaction;
  }

  const authReq = req.clone({
    setHeaders: headers
  });
  
  return next(authReq);
};
