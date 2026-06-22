export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface User {
  login: string;
  password: string;
  role: UserRole; 
}

export interface LoginResponse {
  token: string;
  user: User;
}
