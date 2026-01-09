import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { UserRole } from '../models/user.model';

export const loginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');
  const currentUser = localStorage.getItem('currentUser');

  if (!token || !currentUser) {
    return true;
  }

  const user = JSON.parse(currentUser);
  const userRole = user.role as UserRole;

  switch (userRole) {
    case UserRole.CLIENT:
      router.navigate(['/client/dashboard']);
      break;
    case UserRole.AGENT_BANCAIRE:
      router.navigate(['/agent/dashboard']);
      break;
    case UserRole.ADMIN:
      router.navigate(['/admin/dashboard']);
      break;
    default:
      router.navigate(['/']);
  }

  return false;
};
