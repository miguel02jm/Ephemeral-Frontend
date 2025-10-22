import type { OtpRequest } from "../types/Auth";

export const API_URL = import.meta.env.VITE_API_URL;

export async function verifyRegisterOtp(otpRequest: OtpRequest) {
  const res = await fetch(`${API_URL}/auth/verify-register-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: otpRequest.email, otp: otpRequest.otp }),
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

export async function verifyResetOtp(otpRequest: OtpRequest) {
  const res = await fetch(`${API_URL}/auth/verify-reset-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: otpRequest.email, otp: otpRequest.otp }),
    credentials: "include",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "OTP invalid");
  }

  return res.json();
}

export async function request_otp(email: string) {
  const res = await fetch(`${API_URL}/auth/request-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "OTP code request failed");
  }

  return res.json();
}
