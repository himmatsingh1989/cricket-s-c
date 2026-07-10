import { create } from 'zustand';
import type { WellnessAnswers } from '../types';

interface WellnessDraftState {
  answers: WellnessAnswers;
  setAnswer: (key: keyof WellnessAnswers, value: number) => void;
  reset: () => void;
}

const initial: WellnessAnswers = { sleep: 4, soreness: 4, energy: 4, mood: 4 };

export const useWellnessDraftStore = create<WellnessDraftState>((set) => ({
  answers: initial,
  setAnswer: (key, value) => set((state) => ({ answers: { ...state.answers, [key]: value } })),
  reset: () => set({ answers: initial }),
}));
