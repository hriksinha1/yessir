import { create } from 'zustand'

export const useUIStore = create((set) => ({
  mobileOpen: false,
  dropdown: null,
  headerHidden: false,
  activeSection: null,
  setMobileOpen: (mobileOpen) => set({ mobileOpen }),
  setDropdown: (dropdown) => set({ dropdown }),
  setHeaderHidden: (headerHidden) => set({ headerHidden }),
  setActiveSection: (activeSection) => set({ activeSection }),
}))
