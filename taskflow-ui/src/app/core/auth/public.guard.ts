import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStore } from './auth.store';

@Injectable({
  providedIn: 'root'
})
export class PublicGuard implements CanActivate {
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  canActivate(): boolean {
    const isAuthenticated = this.authStore.isAuthenticated();

    if (isAuthenticated) {
      this.router.navigate(['/dashboard']);
      return false;
    }

    return true;
  }
}