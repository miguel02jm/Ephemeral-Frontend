import { useQuery } from "@tanstack/react-query";
import * as speakerApi from "../client/speakerApi";
import * as sourceApi from "../client/sourceApi";
import { speakersQueryKeys } from "./queryKeys";

export function useSpeakersQuery() {
  return useQuery({
    queryKey: speakersQueryKeys.list,
    queryFn: speakerApi.getSpeakers,
  });
}

export function useSpeakerSourcesQuery(speakerId: string | null) {
  return useQuery({
    queryKey: speakersQueryKeys.sources(speakerId),
    queryFn: () => sourceApi.listSources(speakerId as string),
    enabled: Boolean(speakerId),
  });
}
