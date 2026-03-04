import type {
  CreateSpeakerData,
  EditSpeakerData,
  PresignedUrlRequest,
} from "../types/Speaker";
import { fetchWithAuth } from "../../auth/services/fetchWithAuth";

export const API_URL = import.meta.env.VITE_API_URL;

export async function getPresignedUploadUrl(request: PresignedUrlRequest) {
  const res = await fetchWithAuth(`${API_URL}/speakers/generate-upload-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get upload URL");
  }

  const data = await res.json();
  return data;
}

export async function getSpeakers() {
  const res = await fetchWithAuth(`${API_URL}/speakers/list-speakers`, {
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
  const res = await fetchWithAuth(`${API_URL}/speakers/create-speaker`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(speakerData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    const detail = errorData?.detail;
    const msg =
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail.map((e: any) => `${e.loc?.join(".")}: ${e.msg}`).join(" | ")
          : errorData?.message || "Failed to create the Speaker";
    throw new Error(msg);
  }
  const data = await res.json();
  return data;
}

export async function editSpeaker(
  speakerId: string,
  speakerData: EditSpeakerData,
) {
  const res = await fetchWithAuth(
    `${API_URL}/speakers/edit-speaker/${speakerId}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(speakerData),
    },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    const detail = errorData?.detail;
    const msg =
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail.map((e: any) => `${e.loc?.join(".")}: ${e.msg}`).join(" | ")
          : errorData?.message || "Failed to edit the Speaker";
    throw new Error(msg);
  }
  const data = await res.json();
  return data;
}

export async function deleteSpeaker(speakerId: string) {
  const res = await fetchWithAuth(
    `${API_URL}/speakers/delete-speaker/${speakerId}`,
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
