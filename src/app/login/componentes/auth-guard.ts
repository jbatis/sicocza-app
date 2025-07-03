import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserService } from './user.service';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const userService = inject(UserService);

  const token = userService.getToken();
  const transaction = userService.getTransaction();
  
  const isExpired = userService.isExpired;
  console.info('Token:', token);
  console.info('Transaction:', transaction);
  if (!token || isExpired) {
    // Limpiar token y transaction si está expirado o ausente
    userService.clear();
    router.navigateByUrl('/login');
    return false;
  }

  return true;
};
