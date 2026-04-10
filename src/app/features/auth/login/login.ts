import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  // ── Form fields ────────────────────────────────────────────────────────────
  email        = '';
  password     = '';
  rememberMe   = false;

  // ── UI state ───────────────────────────────────────────────────────────────
  showPassword = false;
  isLoading    = false;
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.isLoading = true;

    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        // Redirect to home after successful login
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.isLoading = false;

        if (err.error && typeof err.error.detail === 'string') {
          this.errorMessage = err.error.detail;
        } else if (err.status === 401) {
          this.errorMessage = 'Invalid email or password.';
        } else if (err.status === 403) {
          this.errorMessage = 'Your account has been deactivated.';
        } else if (err.status === 0) {
          this.errorMessage = 'Cannot reach the server. Make sure the backend is running.';
        } else {
          this.errorMessage = 'Login failed. Please try again.';
        }

        console.error('Login error:', err);
      },
    });
  }
}