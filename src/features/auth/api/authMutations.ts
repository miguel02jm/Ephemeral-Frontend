import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreateAccountRequest,
  LoginRequest,
  RegisterAccountRequest,
  ResetPasswordRequest,
  VerifyPasswordResetOtpRequest,
} from "../types/auth";
import * as authApi from "../client/authApi";
import * as userApi from "../client/userApi";
import { useAuthStore } from "../store/authStore";
import { authQueryKeys } from "./queryKeys";
import { clearClientSessionState } from "./sessionUtils";

export function useCreateAccountMutation() {
  return useMutation({
    mutationFn: (payload: CreateAccountRequest) =>
      authApi.createAccount(payload),
  });
}

export function useResendOtpMutation() {
  return useMutation({
    mutationFn: (email: string) => authApi.resendOtp(email),
  });
}

export function useLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: LoginRequest) => {
      const accessToken = await authApi.login(payload);
      const authState = useAuthStore.getState();
      authState.setAccessToken(accessToken);
      authState.setIsAuthenticated(true);

      const profile = await userApi.getProfile();
      return { accessToken, profile };
    },
    onSuccess: ({ profile }) => {
      queryClient.setQueryData(authQueryKeys.profile, profile);
    },
    onError: () => {
      clearClientSessionState(queryClient);
    },
  });
}

export function useRegisterAccountMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: RegisterAccountRequest) => {
      const accessToken = await authApi.registerAccount(payload);
      const authState = useAuthStore.getState();
      authState.setAccessToken(accessToken);
      authState.setIsAuthenticated(true);

      const profile = await userApi.getProfile();
      return { accessToken, profile };
    },
    onSuccess: ({ profile }) => {
      queryClient.setQueryData(authQueryKeys.profile, profile);
    },
  });
}

export function useRefreshSessionMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const accessToken = await authApi.refresh();
      const authState = useAuthStore.getState();
      authState.setAccessToken(accessToken);
      authState.setIsAuthenticated(true);

      const profile = await userApi.getProfile();
      return { accessToken, profile };
    },
    onSuccess: ({ profile }) => {
      queryClient.setQueryData(authQueryKeys.profile, profile);
    },
    onError: () => {
      clearClientSessionState(queryClient);
    },
  });
}

export function useExchangeGoogleCodeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (exchangeCode: string) => {
      const accessToken = await authApi.exchangeGoogleCode(exchangeCode);
      const authState = useAuthStore.getState();
      authState.setAccessToken(accessToken);
      authState.setIsAuthenticated(true);

      const profile = await userApi.getProfile();
      return { accessToken, profile };
    },
    onSuccess: ({ profile }) => {
      queryClient.setQueryData(authQueryKeys.profile, profile);
    },
    onError: () => {
      clearClientSessionState(queryClient);
    },
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      try {
        await authApi.logout();
      } catch {
        // Local cleanup still happens in onSettled.
      }
    },
    onSettled: () => {
      clearClientSessionState(queryClient);
    },
  });
}

export function useRequestPasswordResetOtpMutation() {
  return useMutation({
    mutationFn: (email: string) => authApi.request_otp(email),
  });
}

export function useVerifyPasswordResetOtpMutation() {
  return useMutation({
    mutationFn: (payload: VerifyPasswordResetOtpRequest) =>
      authApi.verifyPasswordResetOtp(payload),
  });
}

export function useResetPasswordMutation() {
  return useMutation({
    mutationFn: (payload: ResetPasswordRequest) =>
      authApi.resetPassword(payload),
  });
}
