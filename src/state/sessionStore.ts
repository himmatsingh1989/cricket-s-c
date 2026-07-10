import { create } from 'zustand';
import type { Exercise } from '../types';

const REST_SECONDS = 120;

interface SessionState {
  exercises: Exercise[];
  exIndex: number;
  done: boolean[][];
  startedAt: number | null;
  now: number;
  restEndAt: number | null;
  startSession: (exercises: Exercise[]) => void;
  goToExercise: (index: number) => void;
  toggleSet: (exerciseIndex: number, setIndex: number) => void;
  startRest: (seconds?: number) => void;
  stopRest: () => void;
  reset: () => void;
}

let tickHandle: ReturnType<typeof setInterval> | null = null;
function ensureTicking(get: () => SessionState, set: (partial: Partial<SessionState>) => void) {
  if (tickHandle) return;
  tickHandle = setInterval(() => {
    if (get().exercises.length === 0) {
      if (tickHandle) clearInterval(tickHandle);
      tickHandle = null;
      return;
    }
    set({ now: Date.now() });
  }, 1000);
}
function stopTicking() {
  if (tickHandle) clearInterval(tickHandle);
  tickHandle = null;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  exercises: [],
  exIndex: 0,
  done: [],
  startedAt: null,
  now: Date.now(),
  restEndAt: null,

  startSession: (exercises) => {
    const state = get();
    const sameSession =
      state.exercises.length === exercises.length && state.exercises.every((e, i) => e.id === exercises[i].id);
    if (sameSession && state.startedAt) {
      // Already mid-session (e.g. navigated back to the overview) — keep progress and timers.
      ensureTicking(get, set);
      return;
    }
    const done = exercises.map((e) => e.sets.map(() => false));
    const firstIncomplete = done.findIndex((sets) => sets.some((v) => !v));
    set({
      exercises,
      done,
      exIndex: firstIncomplete >= 0 ? firstIncomplete : 0,
      startedAt: Date.now(),
      now: Date.now(),
      restEndAt: null,
    });
    ensureTicking(get, set);
  },

  goToExercise: (index) => set({ exIndex: index }),

  toggleSet: (exerciseIndex, setIndex) => {
    const state = get();
    const turningOn = !state.done[exerciseIndex][setIndex];
    const done = state.done.map((row) => row.slice());
    done[exerciseIndex][setIndex] = turningOn;
    set({
      done,
      restEndAt: turningOn ? Date.now() + REST_SECONDS * 1000 : state.restEndAt,
    });
  },

  startRest: (seconds = REST_SECONDS) => set({ restEndAt: Date.now() + seconds * 1000 }),
  stopRest: () => set({ restEndAt: null }),

  reset: () => {
    stopTicking();
    set({ exercises: [], exIndex: 0, done: [], startedAt: null, restEndAt: null });
  },
}));

export function elapsedSeconds(state: Pick<SessionState, 'startedAt' | 'now'>): number {
  if (!state.startedAt) return 0;
  return Math.max(0, Math.floor((state.now - state.startedAt) / 1000));
}

export function restRemainingSeconds(state: Pick<SessionState, 'restEndAt' | 'now'>): number {
  if (!state.restEndAt) return 0;
  return Math.max(0, Math.ceil((state.restEndAt - state.now) / 1000));
}

export function formatMmSs(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export { REST_SECONDS };
