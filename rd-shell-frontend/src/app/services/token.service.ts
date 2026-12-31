import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  private accessToken: string | null = null;
  private expiresAt = 0;

  setToken(token: string, expiresIn: number): void {

    this.accessToken = token;

    this.expiresAt = Date.now() + expiresIn * 1000;

  }

  getToken(): string | null {

    if (Date.now() >= this.expiresAt) {
      this.clearToken();
      return null;
    }

    return this.accessToken;

  }

  isAuthenticated(): boolean {

    return this.getToken() !== null;

  }

  clearToken(): void {

    this.accessToken = null;
    this.expiresAt = 0;

  }

}