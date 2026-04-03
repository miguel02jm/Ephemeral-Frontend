import { useQuery } from "@tanstack/react-query";
import * as debateApi from "../client/debateApi";
import { debatesQueryKeys } from "./queryKeys";

export function useDebatesQuery() {
  return useQuery({
    queryKey: debatesQueryKeys.list,
    queryFn: debateApi.listDebates,
  });
}

export function useDebateByIdQuery(debateId: string | null) {
  return useQuery({
    queryKey: debatesQueryKeys.detail(debateId),
    queryFn: () => debateApi.getDebateById(debateId as string),
    enabled: Boolean(debateId),
  });
}

export function useDebateInterventionsQuery(debateId: string | null) {
  return useQuery({
    queryKey: debatesQueryKeys.interventions(debateId),
    queryFn: () => debateApi.listDebateInterventions(debateId as string),
    enabled: Boolean(debateId),
  });
}
