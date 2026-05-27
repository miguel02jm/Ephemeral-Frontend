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
  });
}
