import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { TransactionService } from '../../../core/services/transaction.service';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { User } from '../../../core/models/user.model';
import { TransactionResponse } from '../../../core/models/transaction.model';

@Component({
  selector: 'app-agent-dashboard',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class AgentDashboardComponent implements OnInit {
  currentUser: User | null = null;
  pendingCount = 0;
  todayProcessed = 0;

  constructor(
    private authService: AuthService,
    private transactionService: TransactionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadPendingCount();
  }

  loadPendingCount(): void {
    this.transactionService.getPendingTransactions().subscribe({
      next: (transactions: TransactionResponse[]) => {
        this.pendingCount = transactions.length;
      },
      error: () => {
        this.pendingCount = 0;
      }
    });
  }

  viewPendingOperations(): void {
    this.router.navigate(['/agent/pending-operations']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
