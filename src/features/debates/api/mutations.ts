import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as debateApi from "../client/debateApi";
import { debatesQueryKeys } from "./queryKeys";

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

export function useRegenerateAudioMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (debateId: string) => debateApi.regenerateAudio(debateId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: debatesQueryKeys.list });
    },
  });
}
