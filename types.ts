
/**
 * JSON Data Schema for Users
 */
export interface User {
  id: string;
  username: string;
  password?: string; // Hashed in real DB
  created_at: string;
}

/**
 * JSON Data Schema for Password Credentials
 */
export interface Credential {
  id: string;
  user_id: string;
  url: string;
  nickname: string;
  account_id: string;
  account_password: string;
  created_at: string;
}

export type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
};

export enum Page {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  DASHBOARD = 'DASHBOARD',
  ADD_CREDENTIAL = 'ADD_CREDENTIAL'
}
