import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';

  errorMessage = signal('');
  loading = signal(false);

  onLogin(): void {

    if (this.loading()) {
      return;
    }

    this.errorMessage.set('');

    if (!this.username.trim() || !this.password) {
      this.errorMessage.set(
        'Please enter username and password'
      );
      return;
    }

    this.loading.set(true);

    this.authService.login({
      username: this.username.trim(), password: this.password
    }).pipe(
      finalize(() => {
        this.loading.set(false);
        this.password = '';
      })
    ).subscribe({

      next: (response) => {

        if (response.authenticated && response.user) {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage.set('Invalid credentials');
        }

      },

      error: (error: HttpErrorResponse) => {

        if (error.status === 401) {
          this.errorMessage.set(
            'Invalid username or password'
          );
        } else if (error.status === 0) {
          this.errorMessage.set(
            'Unable to connect to the server'
          );
        } else {
          this.errorMessage.set(
            'Login failed. Please try again'
          );
        }

      }

    });

  }

}