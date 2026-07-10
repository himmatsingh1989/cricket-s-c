import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { repository } from '../data/repository';
import type { CompleteSessionInput } from '../data/repository';
import type { SettingsState, WellnessAnswers } from '../types';
import { queryKeys } from './keys';

export function useAthlete(athleteId: string) {
  return useQuery({ queryKey: queryKeys.athlete(athleteId), queryFn: () => repository.getAthlete(athleteId) });
}

export function useTodaySession(athleteId: string) {
  return useQuery({ queryKey: queryKeys.todaySession(athleteId), queryFn: () => repository.getTodaySession(athleteId) });
}

export function useExercise(exerciseId: string | null) {
  return useQuery({
    queryKey: queryKeys.exercise(exerciseId ?? 'none'),
    queryFn: () => repository.getExercise(exerciseId as string),
    enabled: !!exerciseId,
  });
}

export function useWeekSchedule(athleteId: string) {
  return useQuery({ queryKey: queryKeys.weekSchedule(athleteId), queryFn: () => repository.getWeekSchedule(athleteId) });
}

export function useLoadSummary(athleteId: string) {
  return useQuery({ queryKey: queryKeys.loadSummary(athleteId), queryFn: () => repository.getLoadSummary(athleteId) });
}

export function usePerformanceTrends(athleteId: string) {
  return useQuery({
    queryKey: queryKeys.performanceTrends(athleteId),
    queryFn: () => repository.getPerformanceTrends(athleteId),
  });
}

export function usePersonalBests(athleteId: string) {
  return useQuery({ queryKey: queryKeys.personalBests(athleteId), queryFn: () => repository.getPersonalBests(athleteId) });
}

export function useSeasonTotals(athleteId: string) {
  return useQuery({ queryKey: queryKeys.seasonTotals(athleteId), queryFn: () => repository.getSeasonTotals(athleteId) });
}

export function useTodayWellness(athleteId: string) {
  return useQuery({ queryKey: queryKeys.todayWellness(athleteId), queryFn: () => repository.getTodayWellness(athleteId) });
}

export function useReadinessState(athleteId: string) {
  return useQuery({ queryKey: queryKeys.readinessState(athleteId), queryFn: () => repository.getReadinessState(athleteId) });
}

export function useSubmitWellness(athleteId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (answers: WellnessAnswers) => repository.submitWellness(athleteId, answers),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todayWellness(athleteId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.readinessState(athleteId) });
      // Readiness feeds the coach's squad view too — keep both in sync.
      queryClient.invalidateQueries({ queryKey: queryKeys.squad() });
    },
  });
}

/** Session completion is the one mutation the README calls out as needing to update both
 * the athlete's own Load/Week views and the coach's Squad/Planner views from a single write. */
export function useCompleteSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CompleteSessionInput) => repository.completeSession(input),
    onSuccess: (_result, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.weekSchedule(variables.athleteId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.loadSummary(variables.athleteId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.seasonTotals(variables.athleteId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.squad() });
      queryClient.invalidateQueries({ queryKey: queryKeys.plannerWeek() });
    },
  });
}

export function useInbox(athleteId: string) {
  return useQuery({ queryKey: queryKeys.inbox(athleteId), queryFn: () => repository.getInbox(athleteId) });
}

export function useMarkNotificationRead(athleteId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (notificationId: string) => repository.markNotificationRead(athleteId, notificationId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.inbox(athleteId) }),
  });
}

export function useMarkAllRead(athleteId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => repository.markAllRead(athleteId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.inbox(athleteId) }),
  });
}

export function useSettings(athleteId: string) {
  return useQuery({ queryKey: queryKeys.settings(athleteId), queryFn: () => repository.getSettings(athleteId) });
}

export function useUpdateSettings(athleteId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<SettingsState>) => repository.updateSettings(athleteId, patch),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.settings(athleteId) }),
  });
}
