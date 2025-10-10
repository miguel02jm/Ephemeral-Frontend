import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { useAuthStore } from "../stores/authStore";

export default function AuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();

  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");

    if (token) {
      setAccessToken(token);
      navigate("/");
    } else {
      navigate("/");
    }
  }, [location, navigate]);

  return <div>Processing authentication...</div>;
}
