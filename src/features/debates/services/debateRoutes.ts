import { fetchWithAuth } from "../../auth/services/fetchWithAuth";

export const API_URL = import.meta.env.VITE_API_URL;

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

export async function getDebates() {
  const res = await fetchWithAuth(`${API_URL}/debates/list-debates`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get debates");
  }

  const data = await res.json();
  return data;
}

export async function getDebateById(debateId: string) {
  const res = await fetchWithAuth(`${API_URL}/debate/${debateId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to get debate");
  }

  const data = await res.json();
  return data;
}
