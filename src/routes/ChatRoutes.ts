import type { MessageRequest } from "../types/Message";
import { fetchWithAuth } from "./fetchWithAuth";

export const API_URL = import.meta.env.VITE_API_URL;

export async function getConversations() {
  const res = await fetchWithAuth(`${API_URL}/chat/get-conversations`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get conversations");
  }

  const data = await res.json();
  return data;
}

export async function getSources() {
  const res = await fetchWithAuth(`${API_URL}/chat/get-sources`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get sources");
  }

  const data = await res.json();
  return data;
}

export async function getMessages(conversationId: number) {
  const res = await fetchWithAuth(
    `${API_URL}/chat/get-messages/${conversationId}`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get messages");
  }

  const data = await res.json();
  return data;
}

export async function sendMessage(messageData: MessageRequest) {
  const res = await fetch(`${API_URL}/chat/send-message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(messageData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      errorData?.message || "Failed to send message to the assistant"
    );
  }
  return await res.json();
}
