import { tap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
api = (window as any).__env?.apiUrl || 'https://localhost:62279/api';
  tokenKey = 'ab_token';
  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string) {
  return this.http.post<any>(`${this.api}/auth/login`, { username, password })
    .pipe(tap(res => {
      localStorage.setItem('token', res.token);
    }));
}

  register(username: string, password: string) {
    return this.http.post<any>(`${this.api}/auth/register`, { username, password });
  }

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }
  logout(){ localStorage.removeItem(this.tokenKey); this.router.navigate(['/login']); }
  getToken(){ return localStorage.getItem(this.tokenKey); }
}
