import type { ResetPasswordRequest } from "../types/User";
import { fetchWithAuth } from "./fetchWithAuth";
import type { EditProfileData } from "../types/User";

export const API_URL = import.meta.env.VITE_API_URL;

export async function getPresignedUploadUrl(contentType: string) {
  const res = await fetchWithAuth(`${API_URL}/user/generate-upload-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content_type: contentType }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get upload URL");
  }

  const data = await res.json();
  return data;
}

export async function getProfile() {
  const res = await fetchWithAuth(`${API_URL}/user/me`, { method: "GET" });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Login failed");
  }
  const data = await res.json();
  return data;
}

export async function editProfile(userData: EditProfileData) {
  const res = await fetchWithAuth(`${API_URL}/user/edit-profile`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Edit Profile failed");
  }

  return res.json();
}

export async function deleteAccount() {
  try {
    const res = await fetchWithAuth(`${API_URL}/user/delete-account`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(errorData?.message || "Delete account failed");
    }

    return res.json();
  } catch (err: any) {
    throw new Error(err.message || "Delete account failed");
  }
}

export async function resetPassword(
  resetPasswordRequest: ResetPasswordRequest
) {
  const res = await fetchWithAuth(`${API_URL}/auth/reset-password`, {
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
