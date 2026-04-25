import { z } from "zod";
import type {
  CreateAccountRequest,
  LoginRequest,
  RegisterAccountRequest,
  ResetPasswordRequest,
  VerifyPasswordResetOtpRequest,
} from "../types/auth";
import { apiClient } from "@/lib/axios";
import { toApiErrorMessage } from "@/lib/apiError";

export const API_URL = import.meta.env.VITE_API_URL;

const statusResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
});

const createAccountResponseSchema = statusResponseSchema.extend({
  email: z.string().email(),
});

const tokenResponseSchema = statusResponseSchema.extend({
  access_token: z.string(),
  token_type: z.string(),
});

const passwordResetResponseSchema = statusResponseSchema;

const googleExchangeResponseSchema = z.object({
  access_token: z.string(),
  refresh_token: z.string().optional(),
  token_type: z.string(),
  refresh_token_expires_in: z.number().optional(),
});

const pairingTokenResponseSchema = z.object({
  pairing_token: z.string(),
  expires_in: z.number(),
});

export async function createAccount(
  createAccountRequest: CreateAccountRequest,
) {
  try {
    const response = await apiClient.post("/auth/create-account", {
      email: createAccountRequest.email,
      username: createAccountRequest.username,
      password: createAccountRequest.password,
    });

    return createAccountResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Registration failed"));
  }
}

export async function resendOtp(email: string) {
  try {
    const response = await apiClient.post("/auth/resend-otp", {
      email,
    });

    return createAccountResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to resend OTP"));
  }
}

export async function registerAccount(
  registerAccountRequest: RegisterAccountRequest,
) {
  try {
    const response = await apiClient.post("/auth/verify-account", {
      email: registerAccountRequest.email,
      otp_code: registerAccountRequest.otp_code,
    });

    const data = tokenResponseSchema.parse(response.data);
    return data.access_token;
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Account verification failed"));
  }
}

export async function login(loginRequest: LoginRequest) {
  try {
    const response = await apiClient.post("/auth/signin", {
      username: loginRequest.username,
      password: loginRequest.password,
    });

    const data = tokenResponseSchema.parse(response.data);
    return data.access_token;
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Login failed"));
  }
}

export async function request_otp(email: string) {
  try {
    const response = await apiClient.post("/auth/request-password-reset", {
      email,
    });

    return passwordResetResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "OTP code request failed"));
  }
}

export async function verifyPasswordResetOtp(
  verifyRequest: VerifyPasswordResetOtpRequest,
) {
  try {
    const response = await apiClient.post("/auth/verify-password-reset-otp", {
      email: verifyRequest.email,
      otp_code: verifyRequest.otp_code,
    });

    return passwordResetResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "OTP verification failed"));
  }
}

export async function resetPassword(
  resetPasswordRequest: ResetPasswordRequest,
) {
  try {
    const response = await apiClient.post("/auth/reset-password", {
      email: resetPasswordRequest.email,
      otp_code: resetPasswordRequest.otp_code,
      new_password: resetPasswordRequest.new_password,
    });

    return passwordResetResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Reset password failed"));
  }
}

export async function logout() {
  try {
    const response = await apiClient.post("/auth/logout");
    return statusResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Logout failed"));
  }
}

export function redirectToGoogleLogin() {
  window.location.href = `${API_URL}/auth/google-url`;
}

export async function exchangeGoogleCode(exchangeCode: string) {
  try {
    const response = await apiClient.post("/auth/google/exchange-token", {
      exchange_code: exchangeCode,
    });

    const data = googleExchangeResponseSchema.parse(response.data);
    return data.access_token;
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to exchange Google code"));
  }
}

export async function refresh() {
  try {
    const response = await apiClient.post("/auth/refresh-tokens");
    const data = tokenResponseSchema.parse(response.data);
    return data.access_token;
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Session refresh failed"));
  }
}

export async function generateExtensionPairingToken() {
  try {
    const response = await apiClient.post("/auth/extension/pairing-token");
    return pairingTokenResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(
      toApiErrorMessage(error, "Failed to generate extension pairing token"),
    );
  }
}
