import { create } from "zustand";

interface SidebarState {
  open: boolean;
  setOpen: (open: boolean) => void;
  animate: boolean;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  open: false,
  animate: true,
  setOpen: (open) => set({ open }),
}));
