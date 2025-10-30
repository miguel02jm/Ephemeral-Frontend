import { fetchWithAuth } from "./fetchWithAuth";

export const API_URL = import.meta.env.VITE_API_URL;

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

export async function createSpeaker(formData: FormData) {
  const res = await fetchWithAuth(`${API_URL}/speaker/create-speaker`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to create the Speaker");
  }
  const data = await res.json();
  return data;
}

export async function editSpeaker(speakerId: number, formData: FormData) {
  const res = await fetchWithAuth(
    `${API_URL}/speaker/edit-speaker/${speakerId}`,
    {
      method: "PATCH",
      body: formData,
    }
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
    }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || "Failed to create the Speaker");
  }
  const data = await res.json();
  return data;
}
