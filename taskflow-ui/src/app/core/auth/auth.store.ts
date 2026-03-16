import { Injectable } from '@angular/core';
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';
import { AuthState, User, LoginResponse } from './auth.models';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isLoading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((state) => ({
    isAuthenticated: computed(() => !!state.user() && !!state.accessToken()),
    isLoading: computed(() => state.isLoading()),
    user: computed(() => state.user()),
    error: computed(() => state.error()),
  })),
  withMethods((store) => ({
    // Set loading state
    setLoading: (isLoading: boolean) => {
      patchState(store, { isLoading });
    },

    // Set error message
    setError: (error: string | null) => {
      patchState(store, { error });
    },

    // Login success - store user and tokens
    loginSuccess: (response: LoginResponse) => {
      patchState(store, {
        user: response.user,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken ?? null,
        error: null,
        isLoading: false,
      });
    },

    // Login failure
    loginFailure: (error: string) => {
      patchState(store, { error, isLoading: false });
    },

    // Register success
    registerSuccess: (response: LoginResponse) => {
      patchState(store, {
        user: response.user,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken ?? null,
        error: null,
        isLoading: false,
      });
    },

    // Logout
    logout: () => {
      patchState(store, {
        user: null,
        accessToken: null,
        refreshToken: null,
        error: null,
        isLoading: false,
      });
    },

    // Restore session from storage
    restoreSession: (user: User, accessToken: string, refreshToken?: string) => {
      patchState(store, {
        user,
        accessToken,
        refreshToken: refreshToken ?? null,
        error: null,
      });
    },
  }))
);
