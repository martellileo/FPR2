export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface AuthenticationCredentials {
  login: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  login: string;
  role: UserRole;
}

export interface AuthSession {
  token: string;
  login: string;
  role: UserRole;
}
