/**
 * User Role Enum
 * Defines the three types of users in the system
 */
export enum UserRole {
  CLIENT = 'CLIENT',
  AGENT_BANCAIRE = 'AGENT_BANCAIRE',
  ADMIN = 'ADMIN'
}

/**
 * User Interface
 * Represents a user in the system
 */
export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  enabled: boolean;
}

/**
 * Login Request Interface
 * Data required to log in
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Login Response Interface
 * Data received after successful login
 */
export interface LoginResponse {
  token: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

/**
 * Create User Request Interface
 * Data required to create a new user (Admin only)
 */
export interface CreateUserRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

/**
 * User Response Interface
 * Data received when fetching user information
 */
export interface UserResponse {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  enabled: boolean;
}
