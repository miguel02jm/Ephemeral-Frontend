// src/components/AuthInitializer.tsx
import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../features/auth/store/authStore";
import { useSidebarStore } from "../core/store/uiStore";
import { postOttToExtension } from "../features/auth/services/extensionAuth";

export function AuthInitializer() {
  const refresh = useAuthStore((state) => state.refresh);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setIsAuthModalOpen = useSidebarStore(
    (state) => state.setIsAuthModalOpen,
  );
  const setFromExtension = useSidebarStore((state) => state.setFromExtension);
  const setAuthModalInitialView = useSidebarStore(
    (state) => state.setAuthModalInitialView,
  );
  const [loading, setLoading] = useState(true);
  const initialized = useRef(false);
  const extensionHandled = useRef(false);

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

  useEffect(() => {
    if (loading) return;
    if (extensionHandled.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("source") !== "extension") return;

    if (isAuthenticated) {
      extensionHandled.current = true;
      postOttToExtension().catch((err) =>
        console.error("❌ Failed to post OTT:", err),
      );
    } else {
      const mode = params.get("mode");
      setAuthModalInitialView(mode === "signup" ? "register" : "login");
      setFromExtension(true);
      setIsAuthModalOpen(true);
    }
  }, [
    loading,
    isAuthenticated,
    setIsAuthModalOpen,
    setFromExtension,
    setAuthModalInitialView,
  ]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen w-full bg-bg-primary">
        <p className="text-text-tertiary">Loading...</p>
      </div>
    );
  }

  return null;
}
