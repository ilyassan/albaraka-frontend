/**
 * Account Interface
 * Represents a bank account in the system
 */
export interface Account {
  id: number;
  accountNumber: string;
  balance: number;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

/**
 * Account Response Interface
 * Data received when fetching account information
 */
export interface AccountResponse {
  id: number;
  accountNumber: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}
