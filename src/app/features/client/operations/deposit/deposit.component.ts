import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TransactionService } from '../../../../core/services/transaction.service';
import { AccountService } from '../../../../core/services/account.service';
import { ErrorHandlerService } from '../../../../core/services/error-handler.service';
import { environment } from '../../../../../environments/environment';
import { TransactionStatus } from '../../../../core/models/transaction.model';

@Component({
  selector: 'app-deposit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './deposit.component.html',
  styleUrl: './deposit.component.css'
})
export class DepositComponent implements OnInit {
  depositForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  currentBalance = 0;
  showWarning = false;
  validationThreshold = environment.validationThreshold;

  constructor(
    private fb: FormBuilder,
    private transactionService: TransactionService,
    private accountService: AccountService,
    private errorHandler: ErrorHandlerService,
    private router: Router
  ) {
    this.depositForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.loadBalance();
    this.depositForm.get('amount')?.valueChanges.subscribe(value => {
      this.showWarning = value > this.validationThreshold;
    });
  }

  loadBalance(): void {
    this.accountService.getBalance().subscribe({
      next: (response) => {
        this.currentBalance = response.balance;
      },
      error: (error) => {
        console.error('Error loading balance:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.depositForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const amount = this.depositForm.value.amount;

    this.transactionService.deposit(amount).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.status === TransactionStatus.COMPLETED) {
          this.successMessage = `Deposit of ${amount} DH completed successfully!`;
          this.depositForm.reset();
          this.loadBalance();
          setTimeout(() => {
            this.router.navigate(['/client/dashboard']);
          }, 2000);
        } else if (response.status === TransactionStatus.PENDING) {
          this.successMessage = `Deposit created successfully! Transaction is pending approval. Please upload a justification document.`;
          setTimeout(() => {
            this.router.navigate(['/client/documents/upload', response.id]);
          }, 2000);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = this.errorHandler.getErrorMessage(error);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/client/dashboard']);
  }

  get amount() {
    return this.depositForm.get('amount');
  }
}
