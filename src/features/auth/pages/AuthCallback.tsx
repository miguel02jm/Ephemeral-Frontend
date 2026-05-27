import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { useAuthStore } from "../store/authStore";
import * as userApi from "../client/userApi";
import { authQueryKeys } from "../api/queryKeys";
import { clearClientSessionState } from "../api/sessionUtils";
import { useExchangeGoogleCodeMutation } from "../api/authMutations";

export default function AuthCallback() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const exchangeGoogleCodeMutation = useExchangeGoogleCodeMutation();
  const hasHandledInMountRef = useRef(false);

  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  useEffect(() => {
    if (hasHandledInMountRef.current) {
      return;
    }

    hasHandledInMountRef.current = true;

    const handle = async () => {
      const params = new URLSearchParams(location.search);
      const token = params.get("token");
      const code = params.get("code");

      try {
        if (token) {
          setAccessToken(token);
          setIsAuthenticated(true);

          const profile = await userApi.getProfile();
          queryClient.setQueryData(authQueryKeys.profile, profile);
        } else if (code) {
          const codeStorageKey = `google_exchange_code:${code}`;
          const codeState = window.sessionStorage.getItem(codeStorageKey);

          if (codeState === "pending" || codeState === "done") {
            navigate("/debates", { replace: true });
            return;
          }

          params.delete("code");
          const cleanedSearch = params.toString();
          window.history.replaceState(
            {},
            document.title,
            cleanedSearch
              ? `${location.pathname}?${cleanedSearch}`
              : location.pathname,
          );

          window.sessionStorage.setItem(codeStorageKey, "pending");
          await exchangeGoogleCodeMutation.mutateAsync(code);
          window.sessionStorage.setItem(codeStorageKey, "done");
        } else {
          navigate("/debates", { replace: true });
          return;
        }

        navigate("/debates", { replace: true });
      } catch (err: any) {
        if (code) {
          const codeStorageKey = `google_exchange_code:${code}`;
          window.sessionStorage.removeItem(codeStorageKey);
        }
        console.error("Auth callback failed:", err);
        clearClientSessionState(queryClient);
        navigate("/debates", { replace: true });
      }
    };

    handle();
  }, [
    exchangeGoogleCodeMutation,
    navigate,
    queryClient,
    setAccessToken,
    setIsAuthenticated,
  ]);

  return <div>{t("common.processing_authentication")}</div>;
}
