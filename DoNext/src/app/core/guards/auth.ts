import { inject } from '@angular/core';

import { CanActivateFn, Router } from '@angular/router';
import { UserState } from '../state/user-state';

export const authGuard: CanActivateFn = () => {
  const userState = inject(UserState);
  const router = inject(Router);

  if (userState.isLoggedIn()) {
    return true;
  }

  return router.createUrlTree(['']);
};