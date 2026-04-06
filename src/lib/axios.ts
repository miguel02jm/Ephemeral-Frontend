import axios, {
  AxiosHeaders,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import { z } from "zod";
import { useAuthStore } from "@/features/auth/store/authStore";
import { useUserStore } from "@/features/auth/store/userStore";

const refreshTokenResponseSchema = z.object({
  access_token: z.string(),
});

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const baseURL = import.meta.env.VITE_API_URL;

const refreshClient = axios.create({
  baseURL,
  withCredentials: true,
});

export const apiClient = axios.create({
  baseURL,
  withCredentials: true,
});

let refreshPromise: Promise<string> | null = null;

const clearSessionState = async () => {
  const authState = useAuthStore.getState();
  authState.clearAuth();
  useUserStore.getState().clearUser();

  const { useSpeakerStore } = await import("@/features/speakers/store/speakerStore");

  useSpeakerStore.getState().clearSpeakers();
};

const getRefreshedAccessToken = async (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post("/auth/refresh-tokens")
      .then((response) => {
        const data = refreshTokenResponseSchema.parse(response.data);
        return data.access_token;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

apiClient.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;

  if (accessToken) {
    config.headers = config.headers ?? new AxiosHeaders();
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;

    if (!error.response || !originalRequest) {
      throw error;
    }

    const isUnauthorized = error.response.status === 401;
    const isRefreshCall = originalRequest.url?.includes("/auth/refresh-tokens");
    const isAuthEndpoint = originalRequest.url?.startsWith("/auth/");
    const hasAccessToken = Boolean(useAuthStore.getState().accessToken);

    if (
      !isUnauthorized ||
      isRefreshCall ||
      isAuthEndpoint ||
      !hasAccessToken ||
      originalRequest._retry
    ) {
      throw error;
    }

    originalRequest._retry = true;

    try {
      const newAccessToken = await getRefreshedAccessToken();

      const authState = useAuthStore.getState();
      authState.setAccessToken(newAccessToken);
      authState.setIsAuthenticated(true);

      originalRequest.headers = originalRequest.headers ?? new AxiosHeaders();
      originalRequest.headers.set("Authorization", `Bearer ${newAccessToken}`);

      return apiClient(originalRequest);
    } catch (refreshError) {
      await clearSessionState();
      throw refreshError;
    }
  },
);
