import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  static positiveNumber(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value === null || value === undefined || value === '') {
        return null;
      }
      const num = Number(value);
      if (isNaN(num) || num <= 0) {
        return { positiveNumber: { value: control.value } };
      }
      return null;
    };
  }

  static minAmount(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value === null || value === undefined || value === '') {
        return null;
      }
      const num = Number(value);
      if (num < min) {
        return { minAmount: { min, actual: num } };
      }
      return null;
    };
  }

  static maxAmount(max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value === null || value === undefined || value === '') {
        return null;
      }
      const num = Number(value);
      if (num > max) {
        return { maxAmount: { max, actual: num } };
      }
      return null;
    };
  }

  static noWhitespace(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const isWhitespace = control.value.trim().length === 0;
      return isWhitespace ? { whitespace: true } : null;
    };
  }

  static strongPassword(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }

      const hasUpperCase = /[A-Z]/.test(value);
      const hasLowerCase = /[a-z]/.test(value);
      const hasNumber = /[0-9]/.test(value);
      const hasMinLength = value.length >= 8;

      const errors: ValidationErrors = {};

      if (!hasUpperCase) {
        errors['missingUpperCase'] = true;
      }
      if (!hasLowerCase) {
        errors['missingLowerCase'] = true;
      }
      if (!hasNumber) {
        errors['missingNumber'] = true;
      }
      if (!hasMinLength) {
        errors['minLength'] = { requiredLength: 8, actualLength: value.length };
      }

      return Object.keys(errors).length > 0 ? { strongPassword: errors } : null;
    };
  }

  static accountNumber(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }
      const isValid = /^\d{10,16}$/.test(value.toString());
      return isValid ? null : { accountNumber: true };
    };
  }

  static matchField(fieldName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const parent = control.parent;
      if (!parent) {
        return null;
      }
      const fieldToMatch = parent.get(fieldName);
      if (!fieldToMatch) {
        return null;
      }
      if (control.value !== fieldToMatch.value) {
        return { matchField: { field: fieldName } };
      }
      return null;
    };
  }

  static noSpecialChars(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }
      const hasSpecialChars = /[<>\"'%;()&+]/.test(value);
      return hasSpecialChars ? { specialChars: true } : null;
    };
  }

  static validName(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }
      const isValid = /^[a-zA-ZÀ-ÿ\s'-]+$/.test(value);
      return isValid ? null : { validName: true };
    };
  }
}
