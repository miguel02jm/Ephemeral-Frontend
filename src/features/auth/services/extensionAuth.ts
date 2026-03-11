import { fetchWithAuth, API_URL } from "./fetchWithAuth";

/**
 * Generates a one-time token from the backend and posts it to the page
 * so the browser extension content script can pick it up via window.message.
 */
export async function postOttToExtension(): Promise<void> {
  const res = await fetchWithAuth(`${API_URL}/auth/generate-ott`, {
    method: "POST",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      errorData?.detail || errorData?.message || "Failed to generate OTT",
    );
  }

  const data = await res.json();
  console.log("[Ephemeral] Posting OTT to extension:", data.ott);
  window.postMessage(
    { type: "EPHEMERAL_OTT", ott: data.ott },
    window.location.origin,
  );
}
