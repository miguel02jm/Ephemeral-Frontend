import { useAuthStore } from "../store/authStore";

export const API_URL = import.meta.env.VITE_API_URL;

async function refreshAccessToken(): Promise<string | null> {
  const res = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include",
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data.access_token;
}

export async function fetchWithAuth(
  input: RequestInfo,
  init: RequestInit = {},
) {
  const accessToken = useAuthStore.getState().accessToken;
  const setAccessToken = useAuthStore.getState().setAccessToken;
  const logout = useAuthStore.getState().logout;

  let response = await fetch(input, {
    ...init,
    headers: {
      ...(init.headers || {}),
      Authorization: `Bearer ${accessToken}`,
    },
    credentials: "include",
  });

  if (response.status === 401) {
    try {
      const newAccessToken = await refreshAccessToken();
      if (!newAccessToken) throw new Error("Could not refresh token");

      setAccessToken(newAccessToken);

      response = await fetch(input, {
        ...init,
        headers: {
          ...(init.headers || {}),
          Authorization: `Bearer ${newAccessToken}`,
        },
        credentials: "include",
      });
    } catch (error) {
      logout();
      throw new Error("Your session has expired, please log in again.");
    }
  }

  return response;
}
