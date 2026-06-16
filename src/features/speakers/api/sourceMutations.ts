import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreateSourceData,
  RemoteSourceData,
  SourceDeleteScope,
  UpdateSourceData,
} from "../types/Source";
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

export function useCreateRemoteSourceMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RemoteSourceData) => sourceApi.createRemoteSource(payload),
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
      deleteScope,
    }: {
      sourceId: string;
      speakerId: string;
      deleteScope?: SourceDeleteScope;
    }) => sourceApi.deleteSource(sourceId, speakerId, deleteScope),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: speakersQueryKeys.all });
    },
  });
}
