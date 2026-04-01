import type { QueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../store/authStore";
import { useUserStore } from "../store/userStore";
import { useSpeakerStore } from "@/features/speakers/store/speakerStore";
import { useSourceStore } from "@/features/speakers/store/SourceStore";
import { authQueryKeys } from "./queryKeys";

export function clearClientSessionState(queryClient?: QueryClient) {
  const authState = useAuthStore.getState();
  authState.clearAuth();
  authState.setEmail("");
  authState.setResetOtpCode("");

  useUserStore.getState().clearUser();
  useSpeakerStore.getState().clearSpeakers();
  useSourceStore.getState().clearSources();

  if (queryClient) {
    queryClient.removeQueries({ queryKey: authQueryKeys.profile });
  }
}
