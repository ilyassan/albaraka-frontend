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
  selector: 'app-withdrawal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './withdrawal.component.html',
  styleUrl: './withdrawal.component.css'
})
export class WithdrawalComponent implements OnInit {
  withdrawalForm: FormGroup;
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
    this.withdrawalForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.loadBalance();
    this.withdrawalForm.get('amount')?.valueChanges.subscribe(value => {
      this.showWarning = value > this.validationThreshold;
    });
  }

  loadBalance(): void {
    this.accountService.getBalance().subscribe({
      next: (response) => {
        this.currentBalance = response.balance;
        this.withdrawalForm.get('amount')?.setValidators([
          Validators.required,
          Validators.min(0.01),
          Validators.max(this.currentBalance)
        ]);
        this.withdrawalForm.get('amount')?.updateValueAndValidity();
      },
      error: (error) => {
        console.error('Error loading balance:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.withdrawalForm.invalid) {
      return;
    }

    const amount = this.withdrawalForm.value.amount;

    if (amount > this.currentBalance) {
      this.errorMessage = 'Insufficient balance';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.transactionService.withdraw(amount).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.status === TransactionStatus.COMPLETED) {
          this.successMessage = `Withdrawal of ${amount} DH completed successfully!`;
          this.withdrawalForm.reset();
          this.loadBalance();
          setTimeout(() => {
            this.router.navigate(['/client/dashboard']);
          }, 2000);
        } else if (response.status === TransactionStatus.PENDING) {
          this.successMessage = `Withdrawal created successfully! Transaction is pending approval. Please upload a justification document.`;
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
    return this.withdrawalForm.get('amount');
  }
}
