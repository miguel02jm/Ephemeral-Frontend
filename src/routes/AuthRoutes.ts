import type { LoginRequest, RegisterRequest } from "../types/Auth";
import { useAuthStore } from "../stores/authStore";

export const API_URL = import.meta.env.VITE_API_URL;

export async function register(registerRequest: RegisterRequest) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: registerRequest.email,
      username: registerRequest.username,
      password: registerRequest.password,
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

export function redirectToGoogleLogin() {
  window.location.href = `${API_URL}/auth/google`;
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
  } finally {
    useAuthStore.getState().logout();
  }
}
