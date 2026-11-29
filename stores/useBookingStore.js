import { create } from "zustand";

// UI state for the booking flow. Server data (slots, booking call) goes through React Query.
export const useBookingStore = create((set) => ({
  date: "",
  time: "",
  confirmed: null,
  setDate: (date) => set({ date, time: "" }),
  setTime: (time) => set({ time }),
  setConfirmed: (confirmed) => set({ confirmed }),
  reset: () => set({ confirmed: null, time: "" }),
}));
