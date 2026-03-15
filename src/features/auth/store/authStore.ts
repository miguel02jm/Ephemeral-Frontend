import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  LoginRequest,
  CreateAccountRequest,
  RegisterAccountRequest,
} from "../types/auth";
import type { ResetPasswordRequest } from "../types/auth";
import * as authApi from "../services/AuthRoutes";
import * as userApi from "../services/UserRoutes";
import { useUserStore } from "./userStore";
import { useSpeakerStore } from "../../speakers/store/speakerStore";
import { useSourceStore } from "../../speakers/store/SourceStore";

interface AuthState {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  email: string;
  setEmail: (email: string) => void;

  createAccount: (
    createAccountRequest: CreateAccountRequest,
  ) => Promise<{ success: boolean; error?: string }>;

  login: (
    loginRequest: LoginRequest,
  ) => Promise<{ success: boolean; error?: string }>;

  logout: () => Promise<{ success: boolean; error?: string }>;

  refresh: () => Promise<string | null>;

  verifyAccount: (
    otpRequest: RegisterAccountRequest,
  ) => Promise<{ success: boolean; error?: string }>;

  sendOtpCode: (email: string) => Promise<{ success: boolean; error?: string }>;

  verifyResetOtp: (
    otpRequest: RegisterAccountRequest,
  ) => Promise<{ success: boolean; error?: string }>;

  resetPassword: (
    resetPasswordRequest: ResetPasswordRequest,
  ) => Promise<{ success: boolean; error?: string }>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      setAccessToken: (token) => set({ accessToken: token }),
      isAuthenticated: false,
      setIsAuthenticated: (auth) => set({ isAuthenticated: auth }),
      email: "",
      setEmail: (email) => set({ email }),

      createAccount: async (createAccountRequest: CreateAccountRequest) => {
        try {
          await authApi.createAccount(createAccountRequest);
          return { success: true };
        } catch (err: any) {
          return { success: false, error: err.message || "Register failed" };
        }
      },

      login: async (loginRequest: LoginRequest) => {
        try {
          const token = await authApi.login(loginRequest);
          set({ accessToken: token });

          const profile = await userApi.getProfile();
          useUserStore.getState().setUser(profile);
          set({ isAuthenticated: true });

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

          set({ accessToken: null, isAuthenticated: false });
          useUserStore.getState().clearUser();
          useSpeakerStore.getState().clearSpeakers();
          useSourceStore.getState().clearSources();

          return { success: true };
        } catch (err: any) {
          return { success: false, error: err.message || "Logout failed" };
        }
      },

      refresh: async () => {
        try {
          const token = await authApi.refresh();
          set({ accessToken: token });

          if (token) {
            const profile = await userApi.getProfile();
            useUserStore.getState().setUser(profile);
            set({ isAuthenticated: true });
          }

          return token;
        } catch (err) {
          console.error("❌ Error en refresh:", err);
          useUserStore.getState().clearUser();
          set({ accessToken: null, isAuthenticated: false });
          return null;
        }
      },

      verifyAccount: async (registerAccountRequest: RegisterAccountRequest) => {
        try {
          console.log(
            "[authStore] verifyAccount request:",
            registerAccountRequest,
          );
          const token = await authApi.registerAccount(registerAccountRequest);
          console.log("[authStore] registerAccount token:", token);

          set({ accessToken: token, isAuthenticated: true });

          (async () => {
            try {
              const profile = await userApi.getProfile();
              useUserStore.getState().setUser(profile);
            } catch (profileErr) {
              console.warn(
                "[authStore] failed to load profile after verifyAccount:",
                profileErr,
              );
            }
          })();

          return { success: true };
        } catch (err: any) {
          console.error("[authStore] verifyAccount failed:", err);
          return {
            success: false,
            error: err.message || "OTP verification failed",
          };
        }
      },

      sendOtpCode: async (email: string) => {
        try {
          await authApi.request_otp(email);
          return { success: true };
        } catch (err: any) {
          return { success: false, error: err.message || "OTP request failed" };
        }
      },

      verifyResetOtp: async (
        registerAccountRequest: RegisterAccountRequest,
      ) => {
        try {
          await authApi.verifyResetOtp(registerAccountRequest);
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
          await authApi.resetPassword(resetPasswordRequest);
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
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
