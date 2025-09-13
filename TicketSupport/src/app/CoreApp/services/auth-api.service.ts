// src/app/core/services/auth-api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { LoginDto } from '../models/dto/login.dto';
import { RegisterUserDto } from '../models/dto/register-user.dto';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly base = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }

  register(payload: RegisterUserDto): Observable<any> {
    const url = `${this.base}/${environment.endpoints.auth.register}`;
    return this.http.post<any>(url, payload);
  }


  login(payload: LoginDto): Observable<{ token?: string; userType?: number } | any> {
    const url = `${this.base}/${environment.endpoints.auth.login}`;
    return this.http.post<{ token?: string; userType?: number } | any>(url, payload);
  }

}
