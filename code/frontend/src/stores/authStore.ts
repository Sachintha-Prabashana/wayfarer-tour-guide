import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TOKEN_KEYS } from '../config/constants';
import type { AuthUser, LoginResponse } from '../types/auth';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  setAuth: (data: LoginResponse) => void;
  updateUser: (user: Partial<AuthUser>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      accessToken: null,
      refreshToken: null,

      setAuth: (data: LoginResponse) => {
        localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, data.accessToken);
        localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, data.refreshToken);
        set({
          user: data.user,
          isAuthenticated: true,
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        });
      },

      updateUser: (partialUser) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...partialUser } : null,
        })),

      logout: () => {
        localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
        set({
          user: null,
          isAuthenticated: false,
          accessToken: null,
          refreshToken: null,
        });
      },
    }),
    {
      name: 'wayfarer_auth_storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    },
  ),
);
