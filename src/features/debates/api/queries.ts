import { useQuery } from "@tanstack/react-query";
import * as debateApi from "../client/debateApi";
import { debatesQueryKeys } from "./queryKeys";
import { useAuthStore } from "@/features/auth/store/authStore";

export function useDebatesQuery() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: debatesQueryKeys.list,
    queryFn: debateApi.listDebates,
    enabled: isAuthenticated,
    refetchOnWindowFocus: false,
    refetchInterval: (query) => {
      const data = query.state.data;
      if (!data || data.length === 0) return false;
      const hasPending = data.some(
        (d) =>
          d.status === "GENERATING_SCRIPT" ||
          d.status === "GENERATING_AUDIO",
      );
      return hasPending ? 15000 : false;
    },
  });
}

export function useDebateByIdQuery(debateId: string | null) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: debatesQueryKeys.detail(debateId),
    queryFn: () => debateApi.getDebateById(debateId as string),
    enabled: isAuthenticated && Boolean(debateId),
    refetchOnWindowFocus: false,
  });
}

export function useDebateInterventionsQuery(debateId: string | null) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: debatesQueryKeys.interventions(debateId),
    queryFn: () => debateApi.listDebateInterventions(debateId as string),
    enabled: isAuthenticated && Boolean(debateId),
    refetchOnWindowFocus: false,
    refetchInterval: (query) => {
      const data = query.state.data;
      if (!data || data.length === 0) return 15000;
      return false;
    },
  });
}
