// src/components/AuthInitializer.tsx
import { useEffect, useRef } from "react";
import { useAuthStore } from "../stores/authStore";

export function AuthInitializer() {
  const refresh = useAuthStore((state) => state.refresh);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;

    async function initAuth() {
      initialized.current = true;

      try {
        await refresh();
      } catch (err) {
        console.error("❌ Error initializing authenthication:", err);
      }
    }

    initAuth();
  }, [refresh]);

  return null;
}
