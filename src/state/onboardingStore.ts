import { create } from 'zustand';
import type { Baseline, GoalKey, PlayerRole, PlayingFormat, PlayingLevel } from '../types';

interface OnboardingState {
  role: PlayerRole;
  level: PlayingLevel;
  format: PlayingFormat;
  goals: GoalKey[];
  baseline: Baseline;
  setRole: (role: PlayerRole) => void;
  setLevel: (level: PlayingLevel) => void;
  setFormat: (format: PlayingFormat) => void;
  toggleGoal: (goal: GoalKey) => void;
  adjustBaseline: (key: keyof Baseline, delta: number, step: number, min: number, max: number) => void;
  reset: () => void;
}

const initial = {
  role: 'seam' as PlayerRole,
  level: 'state' as PlayingLevel,
  format: 't20' as PlayingFormat,
  goals: ['power', 'speed'] as GoalKey[],
  baseline: { cmj: 34, sprint30m: 4.2, yoyoIr1: 18.5 } as Baseline,
};

export const MAX_GOALS = 3;

export const useOnboardingStore = create<OnboardingState>((set) => ({
  ...initial,
  setRole: (role) => set({ role }),
  setLevel: (level) => set({ level }),
  setFormat: (format) => set({ format }),
  toggleGoal: (goal) =>
    set((state) => {
      const has = state.goals.includes(goal);
      if (has) return { goals: state.goals.filter((g) => g !== goal) };
      if (state.goals.length >= MAX_GOALS) return {};
      return { goals: [...state.goals, goal] };
    }),
  adjustBaseline: (key, delta, step, min, max) =>
    set((state) => {
      const next = Math.max(min, Math.min(max, state.baseline[key] + delta * step));
      return { baseline: { ...state.baseline, [key]: next } };
    }),
  reset: () => set(initial),
}));
