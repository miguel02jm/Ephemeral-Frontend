import { create } from "zustand";
import { persist } from "zustand/middleware";
import i18n from "../i18n";

type Theme = "light" | "dark" | "system";
type Language = "en" | "es";

interface SettingsState {
  theme: Theme;
  setTheme: (theme: Theme) => void;

  language: Language;
  setLanguage: (language: Language) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: "system",
      setTheme: (newTheme) => set({ theme: newTheme }),

      language: (i18n.language?.split("-")[0] as Language) || "en",
      setLanguage: (newLanguage) => {
        i18n.changeLanguage(newLanguage);
        set({ language: newLanguage });
      },
    }),
    {
      name: "settings-storage",
      onRehydrateStorage: () => (state) => {
        if (state?.language) {
          i18n.changeLanguage(state.language);
        }
      },
    },
  ),
);
