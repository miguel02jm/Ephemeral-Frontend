import { generateExtensionPairingToken } from "./authApi";

/**
 * Generates a pairing token from the backend and posts it to the page
 * so the browser extension content script can pick it up via window.message.
 */
export async function postPairingTokenToExtension(): Promise<void> {
  const data = await generateExtensionPairingToken();
  console.log(
    "[Ephemeral] Posting pairing token to extension:",
    data.pairing_token,
  );
  window.postMessage(
    {
      type: "EPHEMERAL_PAIRING_TOKEN",
      pairingToken: data.pairing_token,
    },
    window.location.origin,
  );
}
