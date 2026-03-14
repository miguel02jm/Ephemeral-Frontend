import { create } from "zustand";
import { persist } from "zustand/middleware";

import * as chatApi from "../services/debateRoutes";

interface ChatState {
  debates: any[];
  getDebates: () => Promise<void>;
}

export const useDebateStore = create<ChatState>()(
  persist(
    (set) => ({
      debates: [],

      getDebates: async () => {
        try {
          const data = await chatApi.getDebates();
          const debates = (data || []).map((d: any) => ({
            debate_id: d.debate_id,
            user_id: d.user_id,
            title: d.title,
            web_content: d.web_content,
            status: d.status,
            audio_url: d.audio_url ?? "",
            speakers: d.speakers ?? [],
            created_at: d.created_at,
          }));

          set({ debates });
        } catch (err) {
          set({ debates: [] });
        }
      },
    }),
    {
      name: "debate-storage",
      partialize: (state) => ({
        debates: state.debates,
      }),
    },
  ),
);

(async () => {
  try {
    const { useAuthStore } = await import("../../auth/store/authStore");

    useAuthStore.subscribe((state) => {
      if (state.isAuthenticated) {
        useDebateStore
          .getState()
          .getDebates()
          .catch((err) =>
            console.error("❌ Failed to refresh debates after auth:", err),
          );
      } else {
        (useDebateStore as any).setState({ debates: [] });
      }
    });
  } catch (err) {
    console.error("❌ Failed to register debateStore auth subscription:", err);
  }
})();
