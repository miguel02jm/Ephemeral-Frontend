import type { ResetPasswordRequest } from "../types/User";

export const API_URL = import.meta.env.VITE_API_URL;

export async function getProfile(accessToken: string | null) {
  const res = await fetch(`${API_URL}/auth/users/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    credentials: "include",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Login failed");
  }

  return res.json();
}

export async function resetPassword(
  resetPasswordRequest: ResetPasswordRequest
) {
  const res = await fetch(`${API_URL}/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: resetPasswordRequest.email,
      new_password: resetPasswordRequest.new_password,
    }),
    credentials: "include",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "OTP code request failed");
  }

  return res.json();
}
