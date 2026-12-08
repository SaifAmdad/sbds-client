import { create } from "zustand";

const useBear = create((set) => ({
  bears: 0,
  removeAllBears: () => set({ bears: 0 }),
}));
