import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { useAuthStore } from "../store/authStore";
import * as authApi from "../services/AuthRoutes";
import * as userApi from "../services/UserRoutes";

export default function AuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();

  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  useEffect(() => {
    const handle = async () => {
      const params = new URLSearchParams(location.search);
      const token = params.get("token");
      const code = params.get("code");

      try {
        let accessToken: string | null = null;

        if (token) {
          accessToken = token;
        } else if (code) {
          accessToken = await authApi.exchangeGoogleCode(code);
        }

        if (accessToken) {
          setAccessToken(accessToken);

          try {
            const profile = await userApi.getProfile();
            const { useUserStore } = await import("../store/userStore");
            useUserStore.getState().setUser(profile);
            setIsAuthenticated(true);
          } catch (err) {
            console.warn("Could not fetch profile after auth callback", err);
          }

          navigate("/");
        } else {
          navigate("/");
        }
      } catch (err: any) {
        console.error("Auth callback failed:", err);
        navigate("/");
      }
    };

    handle();
  }, [location, navigate, setAccessToken, setIsAuthenticated]);

  return <div>Processing authentication...</div>;
}
