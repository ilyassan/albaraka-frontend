import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { UserResponse, UserRole } from '../../../../core/models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
  users: UserResponse[] = [];
  isLoading = true;
  processingId: number | null = null;
  successMessage = '';
  errorMessage = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load users';
        this.isLoading = false;
      }
    });
  }

  createUser(): void {
    this.router.navigate(['/admin/users/create']);
  }

  editUser(id: number): void {
    this.router.navigate(['/admin/users/edit', id]);
  }

  deleteUser(id: number): void {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    this.processingId = id;
    this.clearMessages();

    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.successMessage = 'User deleted successfully';
        this.processingId = null;
        this.loadUsers();
      },
      error: () => {
        this.errorMessage = 'Failed to delete user';
        this.processingId = null;
      }
    });
  }

  toggleUserStatus(user: UserResponse): void {
    this.processingId = user.id;
    this.clearMessages();

    const action = user.enabled
      ? this.userService.disableUser(user.id)
      : this.userService.enableUser(user.id);

    action.subscribe({
      next: () => {
        this.successMessage = `User ${user.enabled ? 'disabled' : 'enabled'} successfully`;
        this.processingId = null;
        this.loadUsers();
      },
      error: () => {
        this.errorMessage = `Failed to ${user.enabled ? 'disable' : 'enable'} user`;
        this.processingId = null;
      }
    });
  }

  clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  getRoleLabel(role: UserRole): string {
    const labels: Record<UserRole, string> = {
      [UserRole.CLIENT]: 'Client',
      [UserRole.AGENT_BANCAIRE]: 'Bank Agent',
      [UserRole.ADMIN]: 'Administrator'
    };
    return labels[role] || role;
  }

  getRoleClass(role: UserRole): string {
    const classes: Record<UserRole, string> = {
      [UserRole.CLIENT]: 'role-client',
      [UserRole.AGENT_BANCAIRE]: 'role-agent',
      [UserRole.ADMIN]: 'role-admin'
    };
    return classes[role] || '';
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }
}
