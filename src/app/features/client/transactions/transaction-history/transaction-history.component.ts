import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TransactionService } from '../../../../core/services/transaction.service';
import { TransactionResponse, TransactionStatus, TransactionType, Page } from '../../../../core/models/transaction.model';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transaction-history.component.html',
  styleUrl: './transaction-history.component.css'
})
export class TransactionHistoryComponent implements OnInit {
  transactions: TransactionResponse[] = [];
  isLoading = true;
  currentPage = 0;
  pageSize = 10;
  totalPages = 0;
  totalElements = 0;

  TransactionType = TransactionType;
  TransactionStatus = TransactionStatus;

  constructor(
    private transactionService: TransactionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {
    this.isLoading = true;
    this.transactionService.getMyTransactions(this.currentPage, this.pageSize).subscribe({
      next: (page: Page<TransactionResponse>) => {
        this.transactions = page.content;
        this.totalPages = page.totalPages;
        this.totalElements = page.totalElements;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading transactions:', error);
        this.isLoading = false;
      }
    });
  }

  viewDetails(transactionId: number): void {
    this.router.navigate(['/client/transactions', transactionId]);
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadTransactions();
    }
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadTransactions();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadTransactions();
    }
  }

  getStatusClass(status: TransactionStatus): string {
    switch (status) {
      case TransactionStatus.COMPLETED:
        return 'status-completed';
      case TransactionStatus.PENDING:
        return 'status-pending';
      case TransactionStatus.REJECTED:
        return 'status-rejected';
      case TransactionStatus.APPROVED:
        return 'status-approved';
      default:
        return '';
    }
  }

  goBack(): void {
    this.router.navigate(['/client/dashboard']);
  }
}
