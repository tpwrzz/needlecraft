import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  createCounter,
  decrementCounter,
  incrementCounter,
  resetCounter,
  resetGlobalCounter,
} from "./logic";
import type { Counter } from "./types";

type State = {
  projectName: string;
  notes: string;
  counters: Counter[];
  setProjectName: (name: string) => void;
  setNotes: (notes: string) => void;
  addCounter: () => void;
  updateCounter: (id: string, patch: Partial<Counter>) => void;
  removeCounter: (id: string) => void;
  incrementCounter: (id: string) => void;
  decrementCounter: (id: string) => void;
  resetCounter: (id: string) => void;
  resetGlobalCounter: (id: string) => void;
};

export const useCountersStore = create<State>()(
  persist(
    (set) => ({
      projectName: "needlecraft",
      notes: "",
      counters: [],

      setProjectName: (projectName) => set({ projectName }),
      setNotes: (notes) => set({ notes }),

      addCounter: () =>
        set((s) => ({
          counters: [
            ...s.counters,
            createCounter(`Counter ${s.counters.length + 1}`),
          ],
        })),

      updateCounter: (id, patch) =>
        set((s) => ({
          counters: s.counters.map((c) =>
            c.id === id ? { ...c, ...patch } : c,
          ),
        })),

      removeCounter: (id) =>
        set((s) => ({ counters: s.counters.filter((c) => c.id !== id) })),

      incrementCounter: (id) =>
        set((s) => ({
          counters: s.counters.map((c) =>
            c.id === id ? incrementCounter(c) : c,
          ),
        })),

      decrementCounter: (id) =>
        set((s) => ({
          counters: s.counters.map((c) =>
            c.id === id ? decrementCounter(c) : c,
          ),
        })),

      resetCounter: (id) =>
        set((s) => ({
          counters: s.counters.map((c) => (c.id === id ? resetCounter(c) : c)),
        })),
      resetGlobalCounter: (id) =>
        set((s) => ({
          counters: s.counters.map((c) =>
            c.id === id ? resetGlobalCounter(c) : c,
          ),
        })),
    }),
    {
      name: "crochet-counter-v1",
      version: 1, // bump when the data shape changes
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
