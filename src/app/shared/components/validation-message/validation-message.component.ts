import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-validation-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './validation-message.component.html',
  styleUrl: './validation-message.component.css'
})
export class ValidationMessageComponent {
  @Input() control: AbstractControl | null = null;
  @Input() fieldName: string = 'Field';
  @Input() customMessages: { [key: string]: string } = {};

  get errorMessage(): string | null {
    if (!this.control || !this.control.errors || !this.control.touched) {
      return null;
    }

    const errors = this.control.errors;

    if (this.customMessages) {
      for (const key of Object.keys(errors)) {
        if (this.customMessages[key]) {
          return this.customMessages[key];
        }
      }
    }

    if (errors['required']) {
      return `${this.fieldName} is required`;
    }

    if (errors['email']) {
      return 'Please enter a valid email address';
    }

    if (errors['minlength']) {
      return `${this.fieldName} must be at least ${errors['minlength'].requiredLength} characters`;
    }

    if (errors['maxlength']) {
      return `${this.fieldName} must not exceed ${errors['maxlength'].requiredLength} characters`;
    }

    if (errors['min']) {
      return `${this.fieldName} must be at least ${errors['min'].min}`;
    }

    if (errors['max']) {
      return `${this.fieldName} must not exceed ${errors['max'].max}`;
    }

    if (errors['pattern']) {
      return `${this.fieldName} format is invalid`;
    }

    if (errors['positiveNumber']) {
      return `${this.fieldName} must be a positive number`;
    }

    if (errors['minAmount']) {
      return `Minimum amount is ${errors['minAmount'].min} DH`;
    }

    if (errors['maxAmount']) {
      return `Maximum amount is ${errors['maxAmount'].max} DH`;
    }

    if (errors['whitespace']) {
      return `${this.fieldName} cannot be empty or whitespace`;
    }

    if (errors['strongPassword']) {
      const pwdErrors = errors['strongPassword'];
      if (pwdErrors.minLength) {
        return 'Password must be at least 8 characters';
      }
      if (pwdErrors.missingUpperCase) {
        return 'Password must contain at least one uppercase letter';
      }
      if (pwdErrors.missingLowerCase) {
        return 'Password must contain at least one lowercase letter';
      }
      if (pwdErrors.missingNumber) {
        return 'Password must contain at least one number';
      }
    }

    if (errors['accountNumber']) {
      return 'Please enter a valid account number (10-16 digits)';
    }

    if (errors['matchField']) {
      return `${this.fieldName} does not match`;
    }

    if (errors['specialChars']) {
      return `${this.fieldName} contains invalid characters`;
    }

    if (errors['validName']) {
      return `${this.fieldName} contains invalid characters`;
    }

    return `${this.fieldName} is invalid`;
  }
}
