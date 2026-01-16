import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { UserService } from '../../../core/services/user.service';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { User, UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  currentUser: User | null = null;
  totalUsers = 0;
  totalClients = 0;
  totalAgents = 0;
  totalAdmins = 0;

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadUserStats();
  }

  loadUserStats(): void {
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.totalUsers = users.length;
        this.totalClients = users.filter(u => u.role === UserRole.CLIENT).length;
        this.totalAgents = users.filter(u => u.role === UserRole.AGENT_BANCAIRE).length;
        this.totalAdmins = users.filter(u => u.role === UserRole.ADMIN).length;
      },
      error: () => {
        this.totalUsers = 0;
      }
    });
  }

  manageUsers(): void {
    this.router.navigate(['/admin/users']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
