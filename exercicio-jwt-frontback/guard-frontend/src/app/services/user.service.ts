import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private url = `${environment.api}`;
  private http = inject(HttpClient);
  private token: null | string = null;

  public async login(user: { login: string; password: string }) {
    this.token = null; 
    
    const response = await firstValueFrom(this.http.post<any>(`${this.url}/auth/login`, user));
    
    this.token = response.token || response; 
  }
  
  public getToken() {
    return this.token;
  }
}
