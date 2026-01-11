import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TransactionRequest, TransactionResponse, Page } from '../models/transaction.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  constructor(private http: HttpClient) { }

  deposit(amount: number): Observable<TransactionResponse> {
    const request: TransactionRequest = { amount };
    return this.http.post<TransactionResponse>(`${environment.apiUrl}/transactions/deposit`, request);
  }

  withdraw(amount: number): Observable<TransactionResponse> {
    const request: TransactionRequest = { amount };
    return this.http.post<TransactionResponse>(`${environment.apiUrl}/transactions/withdrawal`, request);
  }

  transfer(amount: number, beneficiaryAccountId: number): Observable<TransactionResponse> {
    const request: TransactionRequest = { amount, beneficiaryAccountId };
    return this.http.post<TransactionResponse>(`${environment.apiUrl}/transactions/transfer`, request);
  }

  getMyTransactions(page: number, size: number, sort: string = 'createdAt,desc'): Observable<Page<TransactionResponse>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort);

    return this.http.get<Page<TransactionResponse>>(`${environment.apiUrl}/transactions/me`, { params });
  }

  getTransactionById(id: number): Observable<TransactionResponse> {
    return this.http.get<TransactionResponse>(`${environment.apiUrl}/transactions/${id}`);
  }

  approveTransaction(transactionId: number): Observable<TransactionResponse> {
    return this.http.post<TransactionResponse>(`${environment.apiUrl}/admin/transactions/${transactionId}/approve`, {});
  }

  rejectTransaction(transactionId: number): Observable<TransactionResponse> {
    return this.http.post<TransactionResponse>(`${environment.apiUrl}/admin/transactions/${transactionId}/reject`, {});
  }

  getPendingTransactions(): Observable<TransactionResponse[]> {
    return this.http.get<TransactionResponse[]>(`${environment.apiUrl}/admin/transactions/pending`);
  }
}
