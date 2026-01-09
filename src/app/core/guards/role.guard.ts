import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { UserRole } from '../models/user.model';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const router = inject(Router);
    const currentUser = localStorage.getItem('currentUser');

    if (!currentUser) {
      router.navigate(['/login']);
      return false;
    }

    const user = JSON.parse(currentUser);
    const userRole = user.role as UserRole;

    if (allowedRoles.includes(userRole)) {
      return true;
    }

    router.navigate(['/unauthorized']);
    return false;
  };
};
