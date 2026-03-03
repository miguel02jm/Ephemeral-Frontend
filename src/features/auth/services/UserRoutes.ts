import { fetchWithAuth } from "./fetchWithAuth";
import type { EditProfileData } from "../types/User";

export const API_URL = import.meta.env.VITE_API_URL;

export async function getPresignedUploadUrl(contentType: string) {
  const res = await fetchWithAuth(
    `${API_URL}/users/presigned-upload-url?content_type=${encodeURIComponent(contentType)}`,
    { method: "POST" },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      errorData?.detail || errorData?.message || "Failed to get upload URL",
    );
  }

  const data = await res.json();
  return data;
}

export async function getProfile() {
  const res = await fetchWithAuth(`${API_URL}/users/me`, { method: "GET" });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Login failed");
  }
  const data = await res.json();
  return data;
}

export async function editProfile(userData: EditProfileData) {
  const res = await fetchWithAuth(`${API_URL}/users/edit-account`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    let errorMsg = "Edit Account failed";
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
  return data.user as import("../types/User").User;
}

export async function deleteAccount() {
  try {
    const res = await fetchWithAuth(`${API_URL}/users/delete-account`, {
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
