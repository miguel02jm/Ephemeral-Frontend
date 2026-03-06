import type { CreateSourceData, UpdateSourceData } from "../types/Source";
import { fetchWithAuth } from "../../auth/services/fetchWithAuth";

export const API_URL = import.meta.env.VITE_API_URL;

function parseDetail(errorData: any, fallback: string): string {
  const detail = errorData?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail))
    return detail.map((e: any) => `${e.loc?.join(".")}: ${e.msg}`).join(" | ");
  return errorData?.message || fallback;
}

export async function getPresignedUploadUrlSource(contentType: string) {
  const res = await fetchWithAuth(`${API_URL}/sources/generate-upload-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content_type: contentType }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(parseDetail(errorData, "Failed to get upload URL"));
  }

  return res.json();
}

export async function getSources() {
  const res = await fetchWithAuth(`${API_URL}/sources/list-sources`, {
    method: "GET",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(parseDetail(errorData, "Failed to get sources"));
  }

  return res.json();
}

export async function getSource(sourceId: string) {
  const res = await fetchWithAuth(`${API_URL}/sources/source/${sourceId}`, {
    method: "GET",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(parseDetail(errorData, "Failed to get source"));
  }

  return res.json();
}

export async function createSource(data: CreateSourceData) {
  const res = await fetchWithAuth(`${API_URL}/sources/create-source`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(parseDetail(errorData, "Failed to create source"));
  }

  return res.json();
}

export async function updateSource(sourceId: string, data: UpdateSourceData) {
  const res = await fetchWithAuth(
    `${API_URL}/sources/update-source/${sourceId}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(parseDetail(errorData, "Failed to update source"));
  }

  return res.json();
}

export async function deleteSource(sourceId: string) {
  const res = await fetchWithAuth(
    `${API_URL}/sources/delete-source/${sourceId}`,
    {
      method: "DELETE",
    },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(parseDetail(errorData, "Failed to delete source"));
  }

  return res.json();
}
