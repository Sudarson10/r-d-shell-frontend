import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { TokenService } from './token.service';
import { environment } from '../../environments/environment';
import {
  LoginRequest,
  LoginResponse,
  User
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenService = inject(TokenService);

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  private userState = signal<User | null>(null);

  currentUser = this.userState.asReadonly();

 login(credentials: { username: string; password: string }) {

  return this.http.post<LoginResponse>(
    'https://w6vngchtpb.execute-api.ap-south-1.amazonaws.com/auth/login',
    credentials
  ).pipe(
    tap(response => {

      if (response.authenticated) {

        this.tokenService.setToken(
          response.accessToken,
          response.expiresIn
        );

        // Retain your existing user profile handling here.

      }

    })
  );

}

  isLoggedIn(): boolean {
    return this.userState() !== null;
  }

  logout(): void {
    this.userState.set(null);
    this.tokenService.clearToken();
  }

}