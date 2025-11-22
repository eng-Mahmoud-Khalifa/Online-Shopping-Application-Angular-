import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuardGuard: CanActivateFn = (route, state) => {
   const router = inject(Router);
  const isAuth = localStorage.getItem('auth');

  if (!isAuth || isAuth !== 'true') {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
