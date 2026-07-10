import type { RiskTier } from '../theme/colors';

export type PlayerRole = 'batter' | 'seam' | 'spin' | 'allround' | 'keeper';
export type PlayingLevel = 'club' | 'state' | 'intl';
export type PlayingFormat = 't20' | 'odi' | 'test';
export type GoalKey = 'power' | 'speed' | 'endurance' | 'cod' | 'injury' | 'core';
export type Units = 'metric' | 'imperial';

export interface Baseline {
  cmj: number; // counter-movement jump, cm
  sprint30m: number; // seconds
  yoyoIr1: number; // yo-yo IR1 level
}

export interface Athlete {
  id: string;
  name: string;
  initials: string;
  role: PlayerRole;
  roleLabel: string; // e.g. "Seam bowler"
  level: PlayingLevel;
  format: PlayingFormat;
  goals: GoalKey[];
  baseline: Baseline;
  squadLabel: string; // e.g. "State · First-class"
  email: string;
  currentPhase: string; // e.g. "Pre-Season"
  currentBlock: string; // e.g. "Block 2 · wk 3 / 4"
  injuryFreeStreakDays: number;
}

export interface ExerciseSetPrescription {
  reps: string; // display string, e.g. "5 reps" or "20s / side"
  load: string; // display string, e.g. "100kg" or "BW"
}

export interface Exercise {
  id: string;
  name: string;
  tag: string; // STRENGTH / ECCENTRIC / PLYO / UNILATERAL / POWER / CORE
  scheme: string; // "4 x 5" display
  cue: string;
  muscles: string;
  tempo: string;
  why: string; // "why it matters for cricket" callout
  steps: string[]; // how to perform
  faults: string[]; // common faults
  videoUrl?: string;
  sets: ExerciseSetPrescription[];
}

export interface SessionPlan {
  id: string;
  dateISO: string;
  blockLabel: string; // "STRENGTH BLOCK 2 · DAY 1"
  title: string; // "Lower-Body Power"
  typeLabel: string; // "GYM · 55 MIN"
  intent: string; // coaching intent line
  exerciseIds: string[];
}

export interface SetLogEntry {
  exerciseId: string;
  setIndex: number;
  completed: boolean;
  completedAt?: string;
}

export interface SessionLog {
  id: string;
  athleteId: string;
  sessionPlanId: string;
  startedAt: string;
  completedAt?: string;
  setLogs: SetLogEntry[];
  sessionRpe?: number;
  sRpeLoad?: number;
}

export interface WellnessAnswers {
  sleep: number; // 1-5
  soreness: number; // 1-5 (higher = more sore)
  energy: number; // 1-5
  mood: number; // 1-5
}

export interface WellnessLog {
  id: string;
  athleteId: string;
  dateISO: string;
  answers: WellnessAnswers;
  readiness: number; // derived 0-100
  sleepHours: number;
  hrvMs: number;
}

export interface LoadSummary {
  athleteId: string;
  dateISO: string;
  acute7dAU: number;
  chronic28dAU: number;
  acwr: number;
  ballsLast7d: number;
  weeklyAcwrTrend: number[]; // last 8 weeks
  weeklyBallsTrend: number[]; // last 8 weeks
  riskTier: RiskTier;
  wellness7d: { avgSleepHours: number; avgHrv: number; avgSoreness: number };
}

export interface DayHistory {
  dateISO: string;
  dayLetter: string;
  dayNumber: number;
  sessionName: string;
  tag: string;
  loadAU: number;
  note: string;
  state: 'done' | 'today' | 'rest';
}

export interface PerformanceTrend {
  label: string;
  value: string;
  unit: string;
  delta: string;
  deltaIsGood: boolean;
  weeklyBars: number[]; // 0-100 relative heights, last 6 weeks
}

export interface PersonalBest {
  label: string;
  dateLabel: string;
  value: string;
  unit: string;
  delta: string;
  progressPct: number; // 0-100
}

export type NotificationKind = 'coach' | 'alert' | 'session' | 'pb' | 'load';

export interface InboxNotification {
  id: string;
  kind: NotificationKind;
  icon: string;
  title: string;
  timeLabel: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface SettingsState {
  notifications: {
    sessionReminders: boolean;
    loadAlerts: boolean;
    coachMessages: boolean;
    achievements: boolean;
  };
  units: Units;
  devices: {
    whoop: boolean;
    garmin: boolean;
  };
}

// ---- Coach-side models ----

export interface SquadAthleteSummary {
  athleteId: string;
  name: string;
  initials: string;
  roleShort: string; // "SEAM"
  roleLabel: string; // "Seam bowler"
  readiness: number;
  acwr: number;
  ballsLast7d: number;
  riskTier: RiskTier;
  note: string;
  recommendation: string;
}

export interface PlannerDay {
  dateISO: string;
  dow: string; // MON..SUN
  dayNumber: number;
  sessionName: string;
  subLabel: string;
  loadAU: number;
  loadCeilingAU: number;
  flaggedCount: number;
  isToday: boolean;
  isRest: boolean;
  roster: { name: string; riskTier: RiskTier; plan: string }[];
}

export interface MessageTemplateSet {
  alert: string;
  templates: string[];
}
