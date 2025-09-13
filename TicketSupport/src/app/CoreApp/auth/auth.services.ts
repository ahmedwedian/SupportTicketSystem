// src/app/core/auth/auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

const TOKEN_KEY = 'auth_token';
const USER_TYPE_KEY = 'user_type'; // optional: 0 Client, 1 Employee, 2 Manager

@Injectable({ providedIn: 'root' })
export class AuthServices {
  constructor(private router: Router) { }

  setSession(token: string, userType?: number) {
    localStorage.setItem(TOKEN_KEY, token);
    if (userType !== undefined && userType !== null) {
      localStorage.setItem(USER_TYPE_KEY, String(userType));
    }
  }

  get token(): string | null { return localStorage.getItem(TOKEN_KEY); }
  get userType(): number | null { const v = localStorage.getItem(USER_TYPE_KEY); return v !== null ? +v : null; }

  isAuthenticated(): boolean { return !!this.token; }

  isExternalClient(): boolean { return localStorage.getItem(USER_TYPE_KEY) == "0" };
  isSupportEmployee(): boolean { return localStorage.getItem(USER_TYPE_KEY) == "1" };
  isSupportManager(): boolean { return localStorage.getItem(USER_TYPE_KEY) == "2" };

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_TYPE_KEY);
    this.router.navigate(['/login']);
  }
}
