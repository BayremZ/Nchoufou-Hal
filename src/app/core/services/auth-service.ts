import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

export interface UserPayload {
  id:         number;
  first_name: string;
  last_name:  string;
  username:   string;
  email:      string;
  city:       string | null;
  role:       string;
  avatar_url: string | null;
  created_at: Date;
}

export interface LoginResponse {
  access_token: string;
  token_type:   string;
  user:         UserPayload;
}

export interface RegisterResponse {
  message:  string;
  username: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly API   = 'http://localhost:8000/auth';
  private readonly TOKEN = 'token';
  private readonly USER  = 'user';

  // Single source of truth for the logged-in user across the whole app
  private _currentUser$ = new BehaviorSubject<UserPayload | null>(this._loadUser());
  readonly currentUser$: Observable<UserPayload | null> = this._currentUser$.asObservable();

  constructor(private http: HttpClient) {}

  // ── Helpers ──────────────────────────────────────────────────────────────

  private _loadUser(): UserPayload | null {
    try {
      const raw = localStorage.getItem(this.USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.TOKEN);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN);
  }

  // ── Auth actions ─────────────────────────────────────────────────────────

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API}/login`, { email, password }).pipe(
      tap(res => {
        localStorage.setItem(this.TOKEN, res.access_token);
        localStorage.setItem(this.USER, JSON.stringify(res.user));
        this._currentUser$.next(res.user);
      })
    );
  }

  register(data: {
    first_name:       string;
    last_name:        string;
    email:            string;
    city:             string;
    password:         string;
    confirm_password: string;
  }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API}/register`, data).pipe(
      tap(res => {
        localStorage.setItem(this.TOKEN, res.access_token);
        localStorage.setItem(this.USER, JSON.stringify(res.user));
        this._currentUser$.next(res.user);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN);
    localStorage.removeItem(this.USER);
    this._currentUser$.next(null);
  }
}