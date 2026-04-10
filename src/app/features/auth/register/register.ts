import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  // ── Form fields ────────────────────────────────────────────────────────────
  firstName       = '';
  lastName        = '';
  email           = '';
  city            = '';
  password        = '';
  confirmPassword = '';
  termsAccepted   = false;

  // ── UI state ───────────────────────────────────────────────────────────────
  showPassword        = false;
  showConfirmPassword = false;
  isLoading           = false;
  errorMessage        = '';
  successMessage      = '';

  // Password strength
  strengthPercent = 0;
  strengthLabel   = 'Enter a password';
  strengthClass   = '';

  constructor(private auth: AuthService, private router: Router) {}

  // ── Password strength checker ──────────────────────────────────────────────
  checkStrength(value: string): void {
    let score = 0;
    if (value.length >= 8)                     score++;
    if (/[A-Z]/.test(value))                   score++;
    if (/[0-9]/.test(value))                   score++;
    if (/[^A-Za-z0-9]/.test(value))            score++;

    const map: Record<number, [number, string, string]> = {
      0: [0,   'Enter a password', ''],
      1: [25,  'Weak',             'weak'],
      2: [50,  'Fair',             'fair'],
      3: [75,  'Good',             'good'],
      4: [100, 'Strong',           'strong'],
    };
    const [pct, label, cls] = map[score] ?? map[0];
    this.strengthPercent = pct;
    this.strengthLabel   = label;
    this.strengthClass   = cls;
  }

  // ── Submit ─────────────────────────────────────────────────────────────────
  onSubmit(): void {
    this.errorMessage   = '';
    this.successMessage = '';

    // Basic client-side checks
    if (!this.firstName || !this.lastName || !this.email || !this.city || !this.password) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }
    if (!this.termsAccepted) {
      this.errorMessage = 'You must accept the Terms of Service.';
      return;
    }

    this.isLoading = true;

    this.auth.register({
      first_name:       this.firstName,
      last_name:        this.lastName,
      email:            this.email,
      city:             this.city,
      password:         this.password,
      confirm_password: this.confirmPassword,
    }).subscribe({
      next: (res) => {
        this.isLoading = false;
        // No need to show a message and wait — user is already logged in, go straight home
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.isLoading = false;

        if (err.error && typeof err.error.detail === 'string') {
          this.errorMessage = err.error.detail;
        } else if (err.status === 409) {
          this.errorMessage = 'An account with this email already exists.';
        } else if (err.status === 0) {
          this.errorMessage = 'Cannot reach the server. Make sure the backend is running.';
        } else if (err.status === 422) {
          // FastAPI validation error — extract the first message
          const details = err.error?.detail;
          if (Array.isArray(details) && details.length > 0) {
            this.errorMessage = details[0].msg ?? 'Validation error.';
          } else {
            this.errorMessage = 'Please check your inputs.';
          }
        } else {
          this.errorMessage = 'Registration failed. Please try again.';
        }

        console.error('Register error:', err);
      },
    });
  }
}