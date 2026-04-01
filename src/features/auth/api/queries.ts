import { useQuery } from "@tanstack/react-query";
import * as userApi from "../client/userApi";
import { useAuthStore } from "../store/authStore";
import { authQueryKeys } from "./queryKeys";

export function useCurrentUserQuery() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: authQueryKeys.profile,
    queryFn: userApi.getProfile,
    enabled: isAuthenticated,
  });
}
