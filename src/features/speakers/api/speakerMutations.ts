import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreateSpeakerData,
  EditSpeakerData,
  PresignedUrlRequest,
  SpeakerAvatarPreviewRequest,
} from "../types/Speaker";
import * as speakerApi from "../client/speakerApi";
import { speakersQueryKeys } from "./queryKeys";

export function useSpeakerUploadUrlMutation() {
  return useMutation({
    mutationFn: (request: PresignedUrlRequest) =>
      speakerApi.getSpeakerUploadUrl(request),
  });
}

export function useGenerateSpeakerAvatarPreviewMutation() {
  return useMutation({
    mutationFn: (request: SpeakerAvatarPreviewRequest) =>
      speakerApi.generateSpeakerAvatarPreview(request),
  });
}

export function useCreateSpeakerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSpeakerData) =>
      speakerApi.createSpeaker(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: speakersQueryKeys.list });
    },
  });
}

export function useEditSpeakerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      speakerId,
      payload,
    }: {
      speakerId: string;
      payload: EditSpeakerData;
    }) => speakerApi.editSpeaker(speakerId, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: speakersQueryKeys.list });
      queryClient.invalidateQueries({
        queryKey: speakersQueryKeys.sources(variables.speakerId),
      });
    },
  });
}

export function useDeleteSpeakerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (speakerId: string) => speakerApi.deleteSpeaker(speakerId),
    onSuccess: (_, speakerId) => {
      queryClient.invalidateQueries({ queryKey: speakersQueryKeys.list });
      queryClient.removeQueries({
        queryKey: speakersQueryKeys.sources(speakerId),
      });
    },
  });
}
