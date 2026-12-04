"use client";

import { create } from "zustand";
import type { AudienceId } from "@/types/interactup";

export type ThemeMode = "light" | "dark";

interface AppStoreState {
  audienceLens: AudienceId;
  setAudienceLens: (lens: AudienceId) => void;
  selectedGlobeNodeId: string;
  setSelectedGlobeNodeId: (nodeId: string) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

export const useAppStore = create<AppStoreState>((set) => ({
  audienceLens: "students",
  setAudienceLens: (audienceLens) => set({ audienceLens }),
  selectedGlobeNodeId: "delhi-immersion",
  setSelectedGlobeNodeId: (selectedGlobeNodeId) => set({ selectedGlobeNodeId }),
  commandPaletteOpen: false,
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
  toggleCommandPalette: () =>
    set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
  theme: "dark",
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
}));
