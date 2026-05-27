import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSidebarStore } from "@/core/store/uiStore";
import { useAuthStore } from "../store/authStore";
import { useRefreshSessionMutation } from "../api/authMutations";
import { postPairingTokenToExtension } from "../client/extensionBridge";

export function AuthInitializer() {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const refreshSessionMutation = useRefreshSessionMutation();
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
        await refreshSessionMutation.mutateAsync();
      } catch (err) {
        console.error("Error initializing authentication:", err);
      } finally {
        setLoading(false);
      }
    }

    initAuth();
  }, [refreshSessionMutation]);

  useEffect(() => {
    if (loading) return;
    if (extensionHandled.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("source") !== "extension") return;

    if (isAuthenticated) {
      extensionHandled.current = true;
      postPairingTokenToExtension().catch((err) =>
        console.error("Failed to post pairing token:", err),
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
      <div className="fixed inset-0 z-120 flex items-center justify-center bg-bg-primary">
        <p className="text-text-tertiary">{t("common.initializing")}</p>
      </div>
    );
  }

  return null;
}
