import type { CreateSpeakerData, EditSpeakerData } from "../types/Speaker";
import { fetchWithAuth } from "../features/auth/services/fetchWithAuth";

export const API_URL = import.meta.env.VITE_API_URL;

export async function getPresignedUploadUrl(contentType: string) {
  const res = await fetchWithAuth(`${API_URL}/speaker/generate-upload-url`, {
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

export async function getSpeakers() {
  const res = await fetchWithAuth(`${API_URL}/speaker/get-speakers`, {
    method: "GET",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get Speakers");
  }
  const data = await res.json();
  return data;
}

export async function createSpeaker(speakerData: CreateSpeakerData) {
  const res = await fetchWithAuth(`${API_URL}/speaker/create-speaker`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(speakerData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to create the Speaker");
  }
  const data = await res.json();
  return data;
}

export async function editSpeaker(
  speakerId: number,
  speakerData: EditSpeakerData,
) {
  const res = await fetchWithAuth(
    `${API_URL}/speaker/edit-speaker/${speakerId}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(speakerData),
    },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to create the Speaker");
  }
  const data = await res.json();
  return data;
}

export async function deleteSpeaker(speakerId: number) {
  const res = await fetchWithAuth(
    `${API_URL}/speaker/delete-speaker/${speakerId}`,
    {
      method: "DELETE",
    },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to create the Speaker");
  }
  const data = await res.json();
  return data;
}
