import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

  const auth = inject(Auth);
  const router = inject(Router);

  if(auth.isAuthenticated()){
    return true;
  }
  else{
    return router.createUrlTree(['/login'], {
      queryParams: {returnUrl: state.url}
    });
  }
};
