import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DocumentUploadResponse } from '../models/document.model';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private apiUrl = `${environment.apiUrl}/documents`;

  constructor(private http: HttpClient) {}

  uploadDocument(transactionId: number, file: File): Observable<DocumentUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<DocumentUploadResponse>(
      `${this.apiUrl}/upload/${transactionId}`,
      formData
    );
  }

  validateFile(file: File): { valid: boolean; error?: string } {
    const allowedTypes = environment.fileUpload.allowedTypes;
    const maxSize = environment.fileUpload.maxSizeBytes;

    const fileExtension = file.name.split('.').pop()?.toUpperCase() || '';

    if (!allowedTypes.includes(fileExtension)) {
      return {
        valid: false,
        error: `File type not allowed. Accepted types: ${allowedTypes.join(', ')}`
      };
    }

    if (file.size > maxSize) {
      return {
        valid: false,
        error: `File size exceeds ${environment.fileUpload.maxSizeMB}MB limit`
      };
    }

    return { valid: true };
  }
}
