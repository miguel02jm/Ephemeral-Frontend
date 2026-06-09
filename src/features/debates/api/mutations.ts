import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as debateApi from "../client/debateApi";
import { debatesQueryKeys } from "./queryKeys";
import type { Debate } from "../types/Debate";

export function useDeleteDebateMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (debateId: string) => debateApi.deleteDebate(debateId),
    onSuccess: (_, debateId) => {
      queryClient.invalidateQueries({ queryKey: debatesQueryKeys.list });
      queryClient.removeQueries({ queryKey: debatesQueryKeys.detail(debateId) });
      queryClient.removeQueries({
        queryKey: debatesQueryKeys.interventions(debateId),
      });
    },
  });
}

export function useRegenerateDebateMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (debateId: string) => debateApi.regenerateDebate(debateId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: debatesQueryKeys.list });
    },
  });
}

export function useToggleFavoriteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (debateId: string) => debateApi.toggleFavoriteDebate(debateId),
    onSuccess: (updatedDebate) => {
      queryClient.setQueryData<Debate[]>(debatesQueryKeys.list, (old) => {
        if (!old) return old;
        const debate = old.find((d) => d.debate_id === updatedDebate.debate_id);
        if (debate) debate.is_favorite = updatedDebate.is_favorite;
        return old;
      });
    },
  });
}
