import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountResponse } from '../models/account.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  constructor(private http: HttpClient) { }

  getMyAccount(): Observable<AccountResponse> {
    return this.http.get<AccountResponse>(`${environment.apiUrl}/accounts/me`);
  }

  getBalance(): Observable<{ balance: number }> {
    return this.http.get<{ balance: number }>(`${environment.apiUrl}/accounts/me/balance`);
  }

  getAccountById(id: number): Observable<AccountResponse> {
    return this.http.get<AccountResponse>(`${environment.apiUrl}/accounts/${id}`);
  }
}
