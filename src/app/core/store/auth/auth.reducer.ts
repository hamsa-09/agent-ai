import { createReducer, on } from '@ngrx/store';
import { User } from '../../models/user.model';
import * as AuthActions from './auth.actions';

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: any | null;
}

export const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  error: null
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.login, (state) => ({ ...state, isLoading: true, error: null })),
  on(AuthActions.loginSuccess, (state, { response }) => ({
    ...state,
    isLoading: false,
    user: response.user,
    token: response.accessToken,
    error: null
  })),
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error
  })),
  on(AuthActions.register, (state) => ({ ...state, isLoading: true, error: null })),
  on(AuthActions.registerSuccess, (state, { response }) => ({
    ...state,
    isLoading: false,
    user: response.user,
    token: response.accessToken,
    error: null
  })),
  on(AuthActions.registerFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error
  })),
  on(AuthActions.logout, (state) => ({
    ...state,
    user: null,
    token: null,
    error: null
  })),
  on(AuthActions.loadUserFromStorage, (state) => {
    // In a real app, you might sync from localStorage here or in an effect
    // But since the reducer is pure, side effects like reading localStorage are usually handled elsewhere or passed in
    // For simplicity, we assume initialization might happen via effects or APP_INITIALIZER if strict purity is required.
    // However, if we want to hydratestate from localstorage synchronously at startup, meta-reducers are better.
    // Let's keep it simple and assume effects handle re-hydration or components dispatching loadUserFromStorage will trigger an effect.
    return state;
  })
);
