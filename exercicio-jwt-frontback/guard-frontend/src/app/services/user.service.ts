import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { AuthSession, LoginResponse, UserRole } from '../model/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly storageKey = 'auth-session';
  private url = `${environment.api}`;
  private http = inject(HttpClient);
  private session: AuthSession | null = this.restoreSession();

  public async login(user: { login: string; password: string }) {
    const response = await firstValueFrom(this.http.post<LoginResponse>(`${this.url}/auth/login`, user));

    this.session = {
      token: response.token,
      login: response.login,
      role: response.role,
    };

    this.saveSession(this.session);
    return this.session;
  }
  
  public getToken() {
    return this.session?.token ?? null;
  }

  public getLogin() {
    return this.session?.login ?? null;
  }

  public getRole() {
    return this.session?.role ?? null;
  }

  public getSession() {
    return this.session;
  }

  public isAuthenticated() {
    return Boolean(this.session?.token);
  }

  public hasRole(role: UserRole) {
    return this.session?.role === role;
  }

  public logout() {
    this.session = null;

    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.storageKey);
    }
  }

  private saveSession(session: AuthSession) {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(session));
    }
  }

  private restoreSession() {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    const stored = localStorage.getItem(this.storageKey);
    if (!stored) {
      return null;
    }

    try {
      return JSON.parse(stored) as AuthSession;
    } catch {
      localStorage.removeItem(this.storageKey);
      return null;
    }
  }
}
