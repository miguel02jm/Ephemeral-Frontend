import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import { useAuthStore } from "../store/authStore";
import * as userApi from "../client/userApi";
import {
  authQueryKeys,
  clearClientSessionState,
  useExchangeGoogleCodeMutation,
} from "../api/index";

export default function AuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const exchangeGoogleCodeMutation = useExchangeGoogleCodeMutation();

  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  useEffect(() => {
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
          await exchangeGoogleCodeMutation.mutateAsync(code);
        }

        navigate("/debates");
      } catch (err: any) {
        console.error("Auth callback failed:", err);
        clearClientSessionState(queryClient);
        navigate("/debates");
      }
    };

    handle();
  }, [
    exchangeGoogleCodeMutation,
    location,
    navigate,
    queryClient,
    setAccessToken,
    setIsAuthenticated,
  ]);

  return <div>Processing authentication...</div>;
}
