import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TransactionService } from '../../../../core/services/transaction.service';
import { TransactionResponse, TransactionStatus, TransactionType } from '../../../../core/models/transaction.model';

@Component({
  selector: 'app-transaction-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transaction-details.component.html',
  styleUrl: './transaction-details.component.css'
})
export class TransactionDetailsComponent implements OnInit {
  transaction: TransactionResponse | null = null;
  isLoading = true;
  transactionId: number = 0;

  TransactionType = TransactionType;
  TransactionStatus = TransactionStatus;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.transactionId = +params['id'];
      this.loadTransaction();
    });
  }

  loadTransaction(): void {
    this.isLoading = true;
    this.transactionService.getTransactionById(this.transactionId).subscribe({
      next: (transaction) => {
        this.transaction = transaction;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading transaction:', error);
        this.isLoading = false;
      }
    });
  }

  uploadDocument(): void {
    if (this.transaction) {
      this.router.navigate(['/client/documents/upload', this.transaction.id]);
    }
  }

  goBack(): void {
    this.router.navigate(['/client/transactions']);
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
}
