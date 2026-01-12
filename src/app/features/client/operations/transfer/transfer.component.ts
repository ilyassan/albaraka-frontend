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
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './transfer.component.html',
  styleUrl: './transfer.component.css'
})
export class TransferComponent implements OnInit {
  transferForm: FormGroup;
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
    this.transferForm = this.fb.group({
      beneficiaryAccountId: ['', [Validators.required, Validators.min(1)]],
      amount: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.loadBalance();
    this.transferForm.get('amount')?.valueChanges.subscribe(value => {
      this.showWarning = value > this.validationThreshold;
    });
  }

  loadBalance(): void {
    this.accountService.getBalance().subscribe({
      next: (response) => {
        this.currentBalance = response.balance;
        this.transferForm.get('amount')?.setValidators([
          Validators.required,
          Validators.min(0.01),
          Validators.max(this.currentBalance)
        ]);
        this.transferForm.get('amount')?.updateValueAndValidity();
      },
      error: (error) => {
        console.error('Error loading balance:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.transferForm.invalid) {
      return;
    }

    const { beneficiaryAccountId, amount } = this.transferForm.value;

    if (amount > this.currentBalance) {
      this.errorMessage = 'Insufficient balance';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.transactionService.transfer(amount, beneficiaryAccountId).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.status === TransactionStatus.COMPLETED) {
          this.successMessage = `Transfer of ${amount} DH completed successfully!`;
          this.transferForm.reset();
          this.loadBalance();
          setTimeout(() => {
            this.router.navigate(['/client/dashboard']);
          }, 2000);
        } else if (response.status === TransactionStatus.PENDING) {
          this.successMessage = `Transfer created successfully! Transaction is pending approval. Please upload a justification document.`;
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

  get beneficiaryAccountId() {
    return this.transferForm.get('beneficiaryAccountId');
  }

  get amount() {
    return this.transferForm.get('amount');
  }
}
