import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserState } from '../state/user-state';

export const guestGuard: CanActivateFn = () => {
  const userState = inject(UserState);
  const router = inject(Router);

  if (userState.isLoggedIn()) {
    return router.createUrlTree(['/home']);
  }

  return true;
};