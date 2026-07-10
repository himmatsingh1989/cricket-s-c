import type {
  Athlete,
  Exercise,
  InboxNotification,
  LoadSummary,
  PerformanceTrend,
  PersonalBest,
  PlannerDay,
  SessionLog,
  SessionPlan,
  SetLogEntry,
  SettingsState,
  SquadAthleteSummary,
  WellnessAnswers,
  WellnessLog,
} from '../../types';
import type { WeekScheduleDay } from '../mock/sessionPlans';

export interface SeasonTotals {
  sessionsCompleted: number;
  totalLoadAU: number;
  avgWeeklyAcwr: number;
}

export interface CompleteSessionInput {
  athleteId: string;
  planId: string;
  setLogs: SetLogEntry[];
  sessionRpe: number;
  durationMinutes: number;
}

export interface CompleteSessionResult {
  sessionLog: SessionLog;
  loadSummary: LoadSummary;
  weekSchedule: WeekScheduleDay[];
}

export interface ReadinessState {
  readiness: number;
  checkedIn: boolean;
  sorenessOutOf10: number;
}

/**
 * The single seam between UI and data. Everything the app reads or writes goes through here,
 * so swapping the mock implementation for a real backend later never touches screen code.
 */
export interface Repository {
  getAthlete(athleteId: string): Promise<Athlete>;

  getTodaySession(athleteId: string): Promise<{ plan: SessionPlan; exercises: Exercise[] }>;
  getExercise(exerciseId: string): Promise<Exercise>;
  getWeekSchedule(athleteId: string): Promise<WeekScheduleDay[]>;

  getLoadSummary(athleteId: string): Promise<LoadSummary>;
  getPerformanceTrends(athleteId: string): Promise<PerformanceTrend[]>;
  getPersonalBests(athleteId: string): Promise<PersonalBest[]>;
  getSeasonTotals(athleteId: string): Promise<SeasonTotals>;

  getTodayWellness(athleteId: string): Promise<WellnessLog | null>;
  getReadinessState(athleteId: string): Promise<ReadinessState>;
  submitWellness(athleteId: string, answers: WellnessAnswers): Promise<WellnessLog>;

  completeSession(input: CompleteSessionInput): Promise<CompleteSessionResult>;

  getInbox(athleteId: string): Promise<InboxNotification[]>;
  markNotificationRead(athleteId: string, notificationId: string): Promise<InboxNotification[]>;
  markAllRead(athleteId: string): Promise<InboxNotification[]>;

  getSettings(athleteId: string): Promise<SettingsState>;
  updateSettings(athleteId: string, patch: Partial<SettingsState>): Promise<SettingsState>;

  getSquad(): Promise<SquadAthleteSummary[]>;
  getPlannerWeek(): Promise<PlannerDay[]>;
  sendMessage(athleteId: string, text: string): Promise<void>;
}
