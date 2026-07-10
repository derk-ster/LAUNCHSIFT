import { create } from "zustand";

interface DashboardStore {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  toggleSidebar: () => void;
  detailsDrawerOpen: boolean;
  setDetailsDrawerOpen: (v: boolean) => void;
  selectedTokenAddress: string | null;
  setSelectedTokenAddress: (address: string | null) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  sidebarCollapsed: false,
  setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  detailsDrawerOpen: false,
  setDetailsDrawerOpen: (v) => set({ detailsDrawerOpen: v }),
  selectedTokenAddress: null,
  setSelectedTokenAddress: (address) => set({ selectedTokenAddress: address }),
}));
