import { create } from 'zustand'

export const useMotionStore = create((set) => ({
  reducedMotion: false,
  preloaderDone: false,
  lenis: null,
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setPreloaderDone: () => set({ preloaderDone: true }),
  setLenis: (lenis) => set({ lenis }),
}))
