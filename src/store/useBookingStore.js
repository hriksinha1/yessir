import { create } from 'zustand'

export const useBookingStore = create((set) => ({
  selectedCity: 'Kolkata',
  setCity: (selectedCity) => set({ selectedCity }),
}))
