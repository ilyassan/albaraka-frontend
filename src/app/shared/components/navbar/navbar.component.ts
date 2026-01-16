import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User, UserRole } from '../../../core/models/user.model';

interface NavLink {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;
  isMenuOpen = false;
  navLinks: NavLink[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.setNavLinks();
  }

  setNavLinks(): void {
    if (!this.currentUser) return;

    switch (this.currentUser.role) {
      case UserRole.CLIENT:
        this.navLinks = [
          { path: '/client/dashboard', label: 'Dashboard', icon: '🏠' },
          { path: '/client/transactions', label: 'Transactions', icon: '📋' },
          { path: '/client/operations/deposit', label: 'Deposit', icon: '💰' },
          { path: '/client/operations/withdrawal', label: 'Withdrawal', icon: '💸' },
          { path: '/client/operations/transfer', label: 'Transfer', icon: '🔄' }
        ];
        break;
      case UserRole.AGENT_BANCAIRE:
        this.navLinks = [
          { path: '/agent/dashboard', label: 'Dashboard', icon: '🏠' },
          { path: '/agent/pending-operations', label: 'Pending Operations', icon: '⏳' }
        ];
        break;
      case UserRole.ADMIN:
        this.navLinks = [
          { path: '/admin/dashboard', label: 'Dashboard', icon: '🏠' },
          { path: '/admin/users', label: 'User Management', icon: '👥' }
        ];
        break;
    }
  }

  getHeaderColor(): string {
    if (!this.currentUser) return '#0066cc';

    switch (this.currentUser.role) {
      case UserRole.CLIENT:
        return '#0066cc';
      case UserRole.AGENT_BANCAIRE:
        return '#1a5f7a';
      case UserRole.ADMIN:
        return '#6b21a8';
      default:
        return '#0066cc';
    }
  }

  getRoleLabel(): string {
    if (!this.currentUser) return '';

    switch (this.currentUser.role) {
      case UserRole.CLIENT:
        return 'Client';
      case UserRole.AGENT_BANCAIRE:
        return 'Bank Agent';
      case UserRole.ADMIN:
        return 'Administrator';
      default:
        return '';
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
