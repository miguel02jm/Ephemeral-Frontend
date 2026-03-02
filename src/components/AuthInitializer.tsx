// src/components/AuthInitializer.tsx
import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../features/auth/store/authStore";

export function AuthInitializer() {
  const refresh = useAuthStore((state) => state.refresh);
  const [loading, setLoading] = useState(true);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;

    async function initAuth() {
      initialized.current = true;
      try {
        await refresh();
      } catch (err) {
        console.error("❌ Error initializing authentication:", err);
      } finally {
        setLoading(false);
      }
    }

    initAuth();
  }, [refresh]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen w-full bg-bg-primary">
        <p className="text-text-tertiary">Loading...</p>
      </div>
    );
  }

  return null;
}
