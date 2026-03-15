import type {
  LoginRequest,
  CreateAccountRequest,
  RegisterAccountRequest,
} from "../types/auth";
import { useAuthStore } from "../store/authStore";
import type { ResetPasswordRequest } from "../types/auth";

export const API_URL = import.meta.env.VITE_API_URL;

export async function createAccount(
  createAccountRequest: CreateAccountRequest,
) {
  const res = await fetch(`${API_URL}/auth/create-account`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({
      email: createAccountRequest.email,
      username: createAccountRequest.username,
      password: createAccountRequest.password,
    }),
  });

  if (!res.ok) {
    let errorMsg = "Registration failed";
    try {
      const errorData = await res.json();
      errorMsg = errorData?.detail || errorData?.message || errorMsg;
    } catch {
      const errorText = await res.text();
      if (errorText) errorMsg = errorText;
    }
    throw new Error(`${errorMsg}`);
  }

  return await res.json();
}

export async function registerAccount(
  registerAccountRequest: RegisterAccountRequest,
) {
  const res = await fetch(`${API_URL}/auth/register-account`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: registerAccountRequest.email,
      otp_code: registerAccountRequest.otp_code,
    }),
    credentials: "include",
  });
  if (!res.ok) {
    let errorMsg = "Account verification failed";
    try {
      const errorData = await res.json();
      errorMsg = errorData?.detail || errorData?.message || errorMsg;
    } catch {
      const errorText = await res.text();
      if (errorText) errorMsg = errorText;
    }
    throw new Error(`${errorMsg}`);
  }

  const data = await res.json();
  return data.access_token;
}

export async function login(loginRequest: LoginRequest) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: loginRequest.username,
      password: loginRequest.password,
    }),
    credentials: "include",
  });

  if (!res.ok) {
    let errorMsg = "Login failed";
    try {
      const errorData = await res.json();
      errorMsg = errorData?.detail || errorData?.message || errorMsg;
    } catch {
      const errorText = await res.text();
      if (errorText) errorMsg = errorText;
    }
    throw new Error(`${errorMsg}`);
  }

  const data = await res.json();
  return data.access_token;
}

export async function request_otp(email: string) {
  const res = await fetch(`${API_URL}/auth/request-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "OTP code request failed");
  }

  return res.json();
}

export async function verifyResetOtp(otpRequest: RegisterAccountRequest) {
  const res = await fetch(`${API_URL}/auth/verify-otp-reset`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: otpRequest.email,
      otp_code: otpRequest.otp_code,
    }),
    credentials: "include",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "OTP invalid");
  }

  return res.json();
}

export async function resetPassword(
  resetPasswordRequest: ResetPasswordRequest,
) {
  const res = await fetch(`${API_URL}/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: resetPasswordRequest.email,
      new_password: resetPasswordRequest.new_password,
    }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "OTP code request failed");
  }

  return res.json();
}

export async function logout(accessToken: string | null) {
  try {
    const res = await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      credentials: "include",
    });

    return await res.json();
  } catch (err) {
    console.warn("Logout failed, but user state will be cleared anyway", err);
    return { msg: "Logged out" };
  }
}

export function redirectToGoogleLogin() {
  window.location.href = `${API_URL}/auth/google-url`;
}

export async function exchangeGoogleCode(exchangeCode: string) {
  const res = await fetch(`${API_URL}/auth/google/exchange-token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ exchange_code: exchangeCode }),
  });

  if (!res.ok) {
    let errorMsg = "Failed to exchange Google code";
    try {
      const errorData = await res.json();
      errorMsg = errorData?.detail || errorData?.message || errorMsg;
    } catch {
      const errorText = await res.text().catch(() => "");
      if (errorText) errorMsg = errorText;
    }
    throw new Error(errorMsg);
  }

  const data = await res.json();
  return data.access_token;
}

export async function refresh() {
  const res = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Login failed");
  }

  const data = await res.json();
  return data.access_token;
}
