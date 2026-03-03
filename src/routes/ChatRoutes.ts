import type { MessageRequest } from "../types/Message";
import { fetchWithAuth } from "../features/auth/services/fetchWithAuth";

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

export async function createConversation(topic: string) {
  const res = await fetchWithAuth(`${API_URL}/chat/create-conversations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic }),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to create conversation");
  }
  const data = await res.json();
  return data;
}

export async function editConversation(conversationId: number, topic: string) {
  const res = await fetchWithAuth(
    `${API_URL}/chat/edit-conversation/${conversationId}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic }),
    },
  );
  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to edit conversation");
  }
  const data = await res.json();
  return data;
}

export async function deleteConversation(conversationId: number) {
  const res = await fetchWithAuth(
    `${API_URL}/chat/delete-conversation/${conversationId}`,
    {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    },
  );
  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to delete conversation");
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

export async function getPresignedUploadUrl(contentType: string) {
  const res = await fetchWithAuth(`${API_URL}/chat/generate-upload-url`, {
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

export async function createSource(sourceData: {
  source_name: string;
  s3_url: string;
  speaker_ids: number[];
}) {
  const res = await fetchWithAuth(`${API_URL}/chat/create-source`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sourceData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to create the source");
  }
  const data = await res.json();
  return data;
}

export async function deleteSource(sourceId: number) {
  const res = await fetchWithAuth(`${API_URL}/chat/delete-source/${sourceId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to delete the source");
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
    },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get messages");
  }

  const data = await res.json();
  return data;
}

export async function sendMessage(
  conversationId: number,
  messageData: MessageRequest,
) {
  console.log("Sending message:", { conversationId, messageData });
  const res = await fetchWithAuth(
    `${API_URL}/chat/send-message/${conversationId}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(messageData),
    },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      errorData?.message || "Failed to send message to the assistant",
    );
  }
  return await res.json();
}
