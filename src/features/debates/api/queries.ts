import { useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import * as debateApi from "../client/debateApi";
import { debatesQueryKeys } from "./queryKeys";
import { useAuthStore } from "@/features/auth/store/authStore";
import { createSSEClient } from "@/lib/sseClient";
import type { Debate, DebateStreamEvent } from "../types/Debate";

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

export function useDebateStatusStream() {
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const clientsRef = useRef<Map<string, ReturnType<typeof createSSEClient>>>(new Map());
  const userStreamRef = useRef<ReturnType<typeof createSSEClient> | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !accessToken) return;

    const handleEvent = (type: string, data: string) => {
      console.log("[SSE] Event received:", type, data);
      const event = JSON.parse(data) as DebateStreamEvent;

      if (event.type === "status") {
        queryClient.setQueryData<Debate[] | undefined>(
          debatesQueryKeys.list,
          (prev) =>
            prev?.map((d) =>
              d.debate_id === event.debate_id
                ? { ...d, status: event.status, updated_at: event.updated_at }
                : d,
            ),
        );

        queryClient.setQueryData<Debate | undefined>(
          debatesQueryKeys.detail(event.debate_id),
          (prev) =>
            prev
              ? { ...prev, status: event.status, updated_at: event.updated_at }
              : prev,
        );

        if (event.status === "COMPLETED") {
          console.log("[SSE] Debate COMPLETED, fetching audio_url for", event.debate_id);
          // Fetch only the completed debate's detail and merge into list cache
          // Avoids full list refetch which would interrupt audio playback
          void queryClient.fetchQuery({
            queryKey: debatesQueryKeys.detail(event.debate_id),
            queryFn: () => debateApi.getDebateById(event.debate_id),
            staleTime: 0,
          }).then((detail) => {
            if (detail) {
              queryClient.setQueryData<Debate[]>(debatesQueryKeys.list, (prev) =>
                prev?.map((d) =>
                  d.debate_id === event.debate_id
                    ? { ...d, audio_url: detail.audio_url, status: detail.status, updated_at: detail.updated_at }
                    : d,
                ),
              );
            }
          });
        }
      } else if (event.type === "audio_generation_progress") {
        queryClient.setQueryData<Debate | undefined>(
          debatesQueryKeys.detail(event.debate_id),
          (prev) =>
            prev
              ? {
                  ...prev,
                  audio_generation_progress: {
                    intervention_index: event.intervention_index,
                    total_interventions: event.total_interventions,
                  },
                }
              : prev,
        );
      } else if (event.type === "interventions_available") {
        console.log("[SSE] interventions_available for", event.debate_id);
        queryClient.invalidateQueries({
          queryKey: debatesQueryKeys.interventions(event.debate_id),
        });
      }
    };

    console.log("[SSE] Starting user-stream for new debates");
    const userClient = createSSEClient({
      url: debateApi.getUserStreamUrl(accessToken),
      eventTypes: ["new_debate"],
      onEvent: (type: string, data: string) => {
        if (type === "new_debate") {
          // Invalidate list so useDebatesQuery refetches
          queryClient.invalidateQueries({
            queryKey: debatesQueryKeys.list,
          });
          // Also connect a per-debate SSE for the new debate
          const parsed = JSON.parse(data) as { debate_id: string };
          if (parsed.debate_id && !clientsRef.current.has(parsed.debate_id)) {
            const client = createSSEClient({
              url: debateApi.getDebateStatusStreamUrl(parsed.debate_id, accessToken),
              eventTypes: ["status", "audio_generation_progress", "interventions_available"],
              onEvent: handleEvent,
            });
            clientsRef.current.set(parsed.debate_id, client);
            client.connect();
          }
        }
      },
    });
    userClient.connect();
    userStreamRef.current = userClient;

    // Helper: connect per-debate SSE for all currently pending debates
    function syncDebateStreams() {
      const debates = queryClient.getQueryData<Debate[]>(debatesQueryKeys.list);
      if (!debates) return;

      const pendingDebates = debates.filter(
        (d) => (d.status === "GENERATING_SCRIPT" || d.status === "GENERATING_AUDIO") && d.debate_id != null,
      );

      const currentIds = new Set(pendingDebates.map((d) => d.debate_id));
      const existingIds = new Set(clientsRef.current.keys());

      // Disconnect removed debates
      for (const id of existingIds) {
        if (!currentIds.has(id)) {
          clientsRef.current.get(id)?.disconnect();
          clientsRef.current.delete(id);
        }
      }

      // Connect new pending debates
      for (const debate of pendingDebates) {
        if (!debate.debate_id || !accessToken || clientsRef.current.has(debate.debate_id)) continue;
        const client = createSSEClient({
          url: debateApi.getDebateStatusStreamUrl(debate.debate_id, accessToken),
          eventTypes: ["status", "audio_generation_progress", "interventions_available"],
          onEvent: handleEvent,
        });
        console.log("[SSE] Connected per-debate stream for", debate.debate_id, debate.status);
        clientsRef.current.set(debate.debate_id, client);
        client.connect();
      }
    }

    // Initial sync (runs when debates are already in cache)
    syncDebateStreams();

    // Subscribe to list cache changes — handles initial load AND subsequent updates
    const unsubscribe = queryClient.getQueryCache().subscribe((event) => {
      if (event.query.queryKey[0] !== "debates" || event.query.queryKey[1] !== "list") return;
      const updatedList = event.query.state.data as Debate[] | undefined;
      if (!updatedList) return;

      for (const debate of updatedList) {
        if (
          (debate.status === "COMPLETED" || debate.status === "FAILED") &&
          clientsRef.current.has(debate.debate_id)
        ) {
          clientsRef.current.get(debate.debate_id)?.disconnect();
          clientsRef.current.delete(debate.debate_id);
        }
      }

      // Re-sync to connect any new pending debates that appeared
      syncDebateStreams();
    });

    return () => {
      unsubscribe();
      userStreamRef.current?.disconnect();
      userStreamRef.current = null;
      for (const client of clientsRef.current.values()) {
        client.disconnect();
      }
      clientsRef.current.clear();
    };
  }, [isAuthenticated, accessToken, queryClient]);
}

export function useSpeakerSourcesQuery(debateId: string | null) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: debatesQueryKeys.speakerSources(debateId),
    queryFn: () => debateApi.getSpeakerSources(debateId as string),
    enabled: isAuthenticated && Boolean(debateId),
    refetchOnWindowFocus: false,
  });
}
