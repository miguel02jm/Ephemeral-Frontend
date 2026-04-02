import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateSourceData, UpdateSourceData } from "../types/Source";
import * as sourceApi from "../client/sourceApi";
import { speakersQueryKeys } from "./queryKeys";

export function useSourceUploadUrlMutation() {
  return useMutation({
    mutationFn: (contentType: string) =>
      sourceApi.getSourceUploadUrl(contentType),
  });
}

export function useCreateSourceMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSourceData) => sourceApi.createSource(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: speakersQueryKeys.sources(variables.speaker_id ?? null),
      });
    },
  });
}

export function useUpdateSourceMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      sourceId,
      speakerId,
      data,
    }: {
      sourceId: string;
      speakerId: string;
      data: UpdateSourceData;
    }) => sourceApi.updateSource(sourceId, speakerId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: speakersQueryKeys.sources(variables.speakerId),
      });
    },
  });
}

export function useDeleteSourceMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      sourceId,
      speakerId,
    }: {
      sourceId: string;
      speakerId: string;
    }) => sourceApi.deleteSource(sourceId, speakerId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: speakersQueryKeys.sources(variables.speakerId),
      });
    },
  });
}
