import { create } from 'zustand';

export const counterLimits = {
  min: 0,
  max: 9999,
} as const;

interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

function clampCount(count: number) {
  return Math.min(Math.max(count, counterLimits.min), counterLimits.max);
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,

  increment: () => {
    set((state) => ({ count: clampCount(state.count + 1) }));
  },

  decrement: () => {
    set((state) => ({ count: clampCount(state.count - 1) }));
  },

  reset: () => {
    set({ count: 0 });
  },
}));
