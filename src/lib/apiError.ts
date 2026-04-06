import axios from "axios";

type ErrorPayload = {
  detail?: string;
  message?: string;
  error?: {
    message?: string;
  };
};

export function toApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const payload = error.response?.data as ErrorPayload | undefined;
    return (
      payload?.detail ||
      payload?.message ||
      payload?.error?.message ||
      fallback
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
