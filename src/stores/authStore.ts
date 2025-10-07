// src/stores/authStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "../types/User";
import type { LoginRequest, OtpRequest, RegisterRequest } from "../types/Auth";
import type { ResetPasswordRequest } from "../types/User";
import * as authApi from "../routes/AuthRoutes";
import * as userApi from "../routes/UserRoutes";
import * as otpApi from "../routes/OtpRoutes";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  setIsAuthenticated: (auth: boolean) => void;

  email: string;
  setEmail: (email: string) => void;

  registerUser: (
    registerRequest: RegisterRequest
  ) => Promise<{ success: boolean; error?: string }>;
  login: (
    loginRequest: LoginRequest
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<{ success: boolean; error?: string }>;
  refresh: () => Promise<string | null>;

  verifyAccount: (
    otpRequest: OtpRequest
  ) => Promise<{ success: boolean; error?: string }>;
  sendOtpCode: (email: string) => Promise<{ success: boolean; error?: string }>;
  verifyResetOtp: (
    otpRequest: OtpRequest
  ) => Promise<{ success: boolean; error?: string }>;

  resetPassword: (
    resetPasswordRequest: ResetPasswordRequest
  ) => Promise<{ success: boolean; error?: string }>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      setUser: (user) => set({ user }),
      setAccessToken: (token) => set({ accessToken: token }),
      setIsAuthenticated: (auth) => set({ isAuthenticated: auth }),

      email: "",
      setEmail: (email) => set({ email }),

      registerUser: async (registerRequest: RegisterRequest) => {
        try {
          await authApi.register(registerRequest);
          return { success: true };
        } catch (err: any) {
          return { success: false, error: err.message || "Register failed" };
        }
      },

      login: async (loginRequest: LoginRequest) => {
        try {
          const token = await authApi.login(loginRequest);
          set({ accessToken: token });

          const profile = await userApi.getProfile(token);
          set({ user: profile, isAuthenticated: true });

          return { success: true };
        } catch (err: any) {
          return { success: false, error: err.message || "Login failed" };
        }
      },

      logout: async () => {
        const token = get().accessToken;

        try {
          if (token) {
            await authApi.logout(token);
          }

          set({ user: null, accessToken: null, isAuthenticated: false });
          return { success: true };
        } catch (err: any) {
          set({ user: null, accessToken: null, isAuthenticated: false });
          return { success: false, error: err.message || "Logout failed" };
        }
      },

      refresh: async () => {
        try {
          const token = await authApi.refresh();

          set({ accessToken: token });

          if (token) {
            const profile = await userApi.getProfile(token);
            set({ user: profile, isAuthenticated: true });
          }

          return token;
        } catch (err) {
          console.error("❌ Error en refresh:", err);
          set({ accessToken: null, user: null, isAuthenticated: false });
          return null;
        }
      },

      verifyAccount: async (otpRequest: OtpRequest) => {
        try {
          const token = await otpApi.verifyRegisterOtp(otpRequest);
          set({ accessToken: token });

          const profile = await userApi.getProfile(token);
          set({ user: profile, isAuthenticated: true });

          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "OTP verification failed",
          };
        }
      },

      sendOtpCode: async (email: string) => {
        try {
          await otpApi.request_otp(email);
          return { success: true };
        } catch (err: any) {
          return { success: false, error: err.message || "OTP request failed" };
        }
      },

      verifyResetOtp: async (otpRequest: OtpRequest) => {
        try {
          await otpApi.verifyResetOtp(otpRequest);
          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Reset OTP verification failed",
          };
        }
      },

      resetPassword: async (resetPasswordRequest: ResetPasswordRequest) => {
        try {
          await userApi.resetPassword(resetPasswordRequest);
          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Reset password failed",
          };
        }
      },
    }),

    {
      name: "auth-storage",
      partialize: (state) => ({
        accessToken: state.accessToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
