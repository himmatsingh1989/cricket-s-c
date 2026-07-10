import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { CURRENT_ATHLETE_ID } from '../data/mock/athletes';

export type AppMode = 'onboarding' | 'athlete' | 'coach';

interface AuthState {
  mode: AppMode;
  athleteId: string;
  enterAthleteApp: () => void;
  /**
   * The design only specifies athlete-facing sign-in/sign-up — there's no coach login screen
   * in the prototypes. Until that's designed, this is a plain mode switch (surfaced from
   * Settings) rather than a second auth flow.
   */
  switchToCoachView: () => void;
  switchToAthleteView: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      mode: 'onboarding',
      athleteId: CURRENT_ATHLETE_ID,
      enterAthleteApp: () => set({ mode: 'athlete' }),
      switchToCoachView: () => set({ mode: 'coach' }),
      switchToAthleteView: () => set({ mode: 'athlete' }),
      logout: () => set({ mode: 'onboarding' }),
    }),
    {
      name: 'cricket-sc-auth',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
