/**
 * Transaction Type Enum
 * Defines the three types of transactions
 */
export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  TRANSFER = 'TRANSFER'
}

/**
 * Transaction Status Enum
 * Defines the lifecycle states of a transaction
 */
export enum TransactionStatus {
  PENDING = 'PENDING',       // Waiting for approval (amount > 10,000 DH)
  APPROVED = 'APPROVED',     // Approved by agent
  REJECTED = 'REJECTED',     // Rejected by agent
  COMPLETED = 'COMPLETED'    // Successfully completed
}

/**
 * Transaction Interface
 * Represents a transaction in the system
 */
export interface Transaction {
  id: number;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  beneficiaryAccountId?: number; // Optional - only for transfers
  justificationPath?: string;    // Optional - document path if uploaded
  createdAt: string;
  updatedAt: string;
}

/**
 * Transaction Request Interface
 * Data required to create a transaction
 */
export interface TransactionRequest {
  amount: number;
  beneficiaryAccountId?: number; // Required for transfers
}

/**
 * Transaction Response Interface
 * Data received when fetching transaction information
 */
export interface TransactionResponse {
  id: number;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  beneficiaryAccountId?: number;
  justificationPath?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Paginated Transaction Response
 * Used for transaction history with pagination
 */
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number; // Current page number
}
