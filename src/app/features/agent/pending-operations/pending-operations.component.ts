import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TransactionService } from '../../../core/services/transaction.service';
import { TransactionResponse, TransactionType } from '../../../core/models/transaction.model';

@Component({
  selector: 'app-pending-operations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-operations.component.html',
  styleUrl: './pending-operations.component.css'
})
export class PendingOperationsComponent implements OnInit {
  pendingTransactions: TransactionResponse[] = [];
  isLoading = true;
  processingId: number | null = null;
  successMessage = '';
  errorMessage = '';

  constructor(
    private transactionService: TransactionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPendingTransactions();
  }

  loadPendingTransactions(): void {
    this.isLoading = true;
    this.transactionService.getPendingTransactions().subscribe({
      next: (transactions) => {
        this.pendingTransactions = transactions;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load pending transactions';
        this.isLoading = false;
      }
    });
  }

  approveTransaction(id: number): void {
    this.processingId = id;
    this.clearMessages();

    this.transactionService.approveTransaction(id).subscribe({
      next: () => {
        this.successMessage = 'Transaction approved successfully';
        this.processingId = null;
        this.loadPendingTransactions();
      },
      error: () => {
        this.errorMessage = 'Failed to approve transaction';
        this.processingId = null;
      }
    });
  }

  rejectTransaction(id: number): void {
    this.processingId = id;
    this.clearMessages();

    this.transactionService.rejectTransaction(id).subscribe({
      next: () => {
        this.successMessage = 'Transaction rejected successfully';
        this.processingId = null;
        this.loadPendingTransactions();
      },
      error: () => {
        this.errorMessage = 'Failed to reject transaction';
        this.processingId = null;
      }
    });
  }

  clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  getTransactionTypeLabel(type: TransactionType): string {
    const labels: Record<TransactionType, string> = {
      [TransactionType.DEPOSIT]: 'Deposit',
      [TransactionType.WITHDRAWAL]: 'Withdrawal',
      [TransactionType.TRANSFER]: 'Transfer'
    };
    return labels[type] || type;
  }

  getTypeClass(type: TransactionType): string {
    const classes: Record<TransactionType, string> = {
      [TransactionType.DEPOSIT]: 'type-deposit',
      [TransactionType.WITHDRAWAL]: 'type-withdrawal',
      [TransactionType.TRANSFER]: 'type-transfer'
    };
    return classes[type] || '';
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD'
    }).format(amount);
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-MA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  goBack(): void {
    this.router.navigate(['/agent/dashboard']);
  }
}
