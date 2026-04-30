import { create } from "zustand";

import type { AuthView } from "../../features/auth/types/auth";

interface SidebarState {
  open: boolean;
  setOpen: (open: boolean) => void;
  animate: boolean;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  fromExtension: boolean;
  setFromExtension: (fromExtension: boolean) => void;
  authModalInitialView: AuthView;
  setAuthModalInitialView: (view: AuthView) => void;
  authModalSuccessRedirectTo: string | null;
  setAuthModalSuccessRedirectTo: (to: string | null) => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  open: false,
  animate: true,
  setOpen: (open) => set({ open }),
  isAuthModalOpen: false,
  setIsAuthModalOpen: (isAuthModalOpen) => set({ isAuthModalOpen }),
  fromExtension: false,
  setFromExtension: (fromExtension) => set({ fromExtension }),
  authModalInitialView: "login",
  setAuthModalInitialView: (authModalInitialView) =>
    set({ authModalInitialView }),
  authModalSuccessRedirectTo: null,
  setAuthModalSuccessRedirectTo: (authModalSuccessRedirectTo) =>
    set({ authModalSuccessRedirectTo }),
}));
