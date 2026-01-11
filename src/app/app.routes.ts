import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/client/dashboard/dashboard.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'client/dashboard',
    component: DashboardComponent,
    canActivate: [authGuard, roleGuard([UserRole.CLIENT])]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
