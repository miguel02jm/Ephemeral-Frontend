import { useQuery } from "@tanstack/react-query";
import { listMySites } from "@/features/sites/client/siteApi";
import { sitesQueryKeys } from "@/features/sites/api/queryKeys";
import { useAuthStore } from "@/features/auth/store/authStore";

export function useMySitesQuery() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: sitesQueryKeys.list,
    queryFn: listMySites,
    enabled: isAuthenticated,
  });
}
