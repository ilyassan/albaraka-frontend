import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/client/dashboard/dashboard.component';
import { DepositComponent } from './features/client/operations/deposit/deposit.component';
import { WithdrawalComponent } from './features/client/operations/withdrawal/withdrawal.component';
import { TransferComponent } from './features/client/operations/transfer/transfer.component';
import { TransactionHistoryComponent } from './features/client/transactions/transaction-history/transaction-history.component';
import { TransactionDetailsComponent } from './features/client/transactions/transaction-details/transaction-details.component';
import { DocumentUploadComponent } from './features/client/documents/document-upload/document-upload.component';
import { AgentDashboardComponent } from './features/agent/dashboard/dashboard.component';
import { PendingOperationsComponent } from './features/agent/pending-operations/pending-operations.component';
import { AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';
import { UserListComponent } from './features/admin/users/user-list/user-list.component';
import { UserFormComponent } from './features/admin/users/user-form/user-form.component';
import { NotFoundComponent } from './features/errors/not-found/not-found.component';
import { UnauthorizedComponent } from './features/errors/unauthorized/unauthorized.component';
import { authGuard } from './core/guards/auth.guard';
import { loginGuard } from './core/guards/login.guard';
import { roleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
  {
    path: 'client/dashboard',
    component: DashboardComponent,
    canActivate: [authGuard, roleGuard([UserRole.CLIENT])]
  },
  {
    path: 'client/operations/deposit',
    component: DepositComponent,
    canActivate: [authGuard, roleGuard([UserRole.CLIENT])]
  },
  {
    path: 'client/operations/withdrawal',
    component: WithdrawalComponent,
    canActivate: [authGuard, roleGuard([UserRole.CLIENT])]
  },
  {
    path: 'client/operations/transfer',
    component: TransferComponent,
    canActivate: [authGuard, roleGuard([UserRole.CLIENT])]
  },
  {
    path: 'client/transactions',
    component: TransactionHistoryComponent,
    canActivate: [authGuard, roleGuard([UserRole.CLIENT])]
  },
  {
    path: 'client/transactions/:id',
    component: TransactionDetailsComponent,
    canActivate: [authGuard, roleGuard([UserRole.CLIENT])]
  },
  {
    path: 'client/documents/upload/:id',
    component: DocumentUploadComponent,
    canActivate: [authGuard, roleGuard([UserRole.CLIENT])]
  },
  {
    path: 'agent/dashboard',
    component: AgentDashboardComponent,
    canActivate: [authGuard, roleGuard([UserRole.AGENT_BANCAIRE])]
  },
  {
    path: 'agent/pending-operations',
    component: PendingOperationsComponent,
    canActivate: [authGuard, roleGuard([UserRole.AGENT_BANCAIRE])]
  },
  {
    path: 'admin/dashboard',
    component: AdminDashboardComponent,
    canActivate: [authGuard, roleGuard([UserRole.ADMIN])]
  },
  {
    path: 'admin/users',
    component: UserListComponent,
    canActivate: [authGuard, roleGuard([UserRole.ADMIN])]
  },
  {
    path: 'admin/users/create',
    component: UserFormComponent,
    canActivate: [authGuard, roleGuard([UserRole.ADMIN])]
  },
  {
    path: 'admin/users/edit/:id',
    component: UserFormComponent,
    canActivate: [authGuard, roleGuard([UserRole.ADMIN])]
  },
  { path: 'unauthorized', component: UnauthorizedComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent }
];
