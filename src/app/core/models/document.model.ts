/**
 * File Type Enum
 * Defines the allowed file types for document uploads
 */
export enum FileType {
  PDF = 'PDF',
  JPG = 'JPG',
  PNG = 'PNG',
  JPEG = 'JPEG'
}

/**
 * Document Interface
 * Represents a justification document for pending transactions
 */
export interface Document {
  id: number;
  fileName: string;
  fileType: FileType;
  storagePath: string;
  uploadedAt: string;
  transactionId: number;
}

/**
 * Document Upload Response
 * Response received after uploading a document
 */
export interface DocumentUploadResponse {
  message: string;
  documentId: number;
  fileName: string;
  fileType: FileType;
  uploadedAt: string;
}
