import { useQuery } from "@tanstack/react-query";
import * as speakerApi from "../client/speakerApi";
import * as sourceApi from "../client/sourceApi";
import { speakersQueryKeys } from "./queryKeys";
import { useAuthStore } from "@/features/auth/store/authStore";

export function useSpeakersQuery() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: speakersQueryKeys.list,
    queryFn: speakerApi.getSpeakers,
    enabled: isAuthenticated,
  });
}

export function useSpeakerSourcesQuery(speakerId: string | null) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: speakersQueryKeys.sources(speakerId),
    queryFn: () => sourceApi.listSources(speakerId as string),
    enabled: isAuthenticated && Boolean(speakerId),
    refetchInterval: (query) =>
      query.state.data?.some(
        (s) => s.processing_status === "PENDING" || s.processing_status === "PROCESSING",
      )
        ? 3000
        : false,
  });
}

export function useSpeakerRelationshipsQuery(speakerId: string | null) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: speakersQueryKeys.relationships(speakerId),
    queryFn: () => speakerApi.getSpeakerRelationships(speakerId as string),
    enabled: isAuthenticated && Boolean(speakerId),
  });
}
