import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AccountService } from '../../../core/services/account.service';
import { BalanceDisplayComponent } from '../../../shared/components/balance-display/balance-display.component';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { User } from '../../../core/models/user.model';
import { AccountResponse } from '../../../core/models/account.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BalanceDisplayComponent, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  account: AccountResponse | null = null;
  isLoadingAccount = true;

  constructor(
    private authService: AuthService,
    private accountService: AccountService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadAccount();
  }

  loadAccount(): void {
    this.isLoadingAccount = true;
    this.accountService.getMyAccount().subscribe({
      next: (account) => {
        this.account = account;
        this.isLoadingAccount = false;
      },
      error: (error) => {
        console.error('Error loading account:', error);
        this.isLoadingAccount = false;
      }
    });
  }

  navigateToDeposit(): void {
    this.router.navigate(['/client/operations/deposit']);
  }

  navigateToWithdrawal(): void {
    this.router.navigate(['/client/operations/withdrawal']);
  }

  navigateToTransfer(): void {
    this.router.navigate(['/client/operations/transfer']);
  }

  navigateToTransactions(): void {
    this.router.navigate(['/client/transactions']);
  }
}
