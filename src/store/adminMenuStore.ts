import { create } from "zustand";

interface AdminMenuState {
  selectedMenu: string;
  setSelectedMenu: (menu: string) => void;
}

export const useAdminMenuStore = create<AdminMenuState>((set) => ({
  selectedMenu: "Administração",
  setSelectedMenu: (menu) => set({ selectedMenu: menu }),
}));
