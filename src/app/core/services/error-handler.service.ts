import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService {

  handleError(error: HttpErrorResponse): string {
    let errorMessage = '';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client-side error: ${error.error.message}`;
    } else {
      switch (error.status) {
        case 400:
          errorMessage = this.handle400Error(error);
          break;
        case 401:
          errorMessage = 'Unauthorized. Please log in again.';
          break;
        case 403:
          errorMessage = 'Forbidden. You do not have permission to access this resource.';
          break;
        case 404:
          errorMessage = 'Resource not found.';
          break;
        case 500:
          errorMessage = 'Internal server error. Please try again later.';
          break;
        default:
          errorMessage = `Server error: ${error.status} - ${error.message}`;
      }
    }

    console.error('Error occurred:', errorMessage);
    console.error('Full error:', error);

    return errorMessage;
  }

  private handle400Error(error: HttpErrorResponse): string {
    if (error.error && error.error.message) {
      return error.error.message;
    }
    if (error.error && typeof error.error === 'string') {
      return error.error;
    }
    return 'Bad request. Please check your input.';
  }

  getErrorMessage(error: any): string {
    if (error instanceof HttpErrorResponse) {
      return this.handleError(error);
    }
    return 'An unexpected error occurred.';
  }
}
