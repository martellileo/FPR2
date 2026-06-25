import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserRole } from '../model/user.model';
import { UserService } from '../services/user.service';

export const adminGuard: CanActivateFn = () => {
  const userService = inject(UserService);
  const router = inject(Router);

  if (!userService.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  if (userService.hasRole(UserRole.ADMIN)) {
    return true;
  }

  return router.createUrlTree(['/protegida']);
};