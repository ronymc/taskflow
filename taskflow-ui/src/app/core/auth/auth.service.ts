import { Injectable, Inject, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { AuthStore } from './auth.store';
import { LoginRequest, RegisterRequest, LoginResponse } from './auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:8080/api/auth'; // Update with your backend URL
  private readonly authStore = inject(AuthStore);

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Login with email and password
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    this.authStore.setLoading(true);
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        this.authStore.loginSuccess(response);
        this.saveSessionToStorage(response);
      }),
      catchError((error) => {
        const errorMsg = error?.error?.message || 'Login failed';
        this.authStore.loginFailure(errorMsg);
        return throwError(() => new Error(errorMsg));
      })
    );
  }

  /**
   * Register new user
   */
  register(data: RegisterRequest): Observable<LoginResponse> {
    this.authStore.setLoading(true);
    return this.http.post<LoginResponse>(`${this.apiUrl}/register`, data).pipe(
      tap((response) => {
        this.authStore.registerSuccess(response);
        this.saveSessionToStorage(response);
      }),
      catchError((error) => {
        const errorMsg = error?.error?.message || 'Registration failed';
        this.authStore.loginFailure(errorMsg);
        return throwError(() => new Error(errorMsg));
      })
    );
  }

  /**
   * Logout current user
   */
  logout(): void {
    this.authStore.logout();
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  }

  /**
   * Restore session from localStorage (call on app init)
   */
  restoreSession(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return; // skip during SSR
    }

    const token = localStorage.getItem('authToken');
    const userJson = localStorage.getItem('user');

    if (token && userJson) {
      try {
        const user = JSON.parse(userJson);
        this.authStore.restoreSession(user, token);
      } catch (error) {
        console.error('Failed to restore session:', error);
        this.logout();
      }
    }
  }

  /**
   * Save session to localStorage
   */
  private saveSessionToStorage(response: LoginResponse): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    localStorage.setItem('authToken', response.accessToken);
    localStorage.setItem('user', JSON.stringify(response.user));
  }

  /**
   * Get current access token
   */
  getAccessToken(): string | null {
    return this.authStore.accessToken();
  }
}
