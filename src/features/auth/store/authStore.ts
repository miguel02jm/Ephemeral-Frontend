import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  email: string;
  setEmail: (email: string) => void;
  resetOtpCode: string;
  setResetOtpCode: (otpCode: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      setAccessToken: (token) => set({ accessToken: token }),
      isAuthenticated: false,
      setIsAuthenticated: (auth) => set({ isAuthenticated: auth }),
      email: "",
      setEmail: (email) => set({ email }),
      resetOtpCode: "",
      setResetOtpCode: (otpCode) => set({ resetOtpCode: otpCode }),
      clearAuth: () =>
        set({
          accessToken: null,
          isAuthenticated: false,
        }),
    }),

    {
      name: "auth-storage",
      partialize: (state) => ({
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
