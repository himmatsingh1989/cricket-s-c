import {
  acwrTier,
  computeAcwr,
  computeReadiness,
  computeSRpeLoad,
  readinessStatus,
  rollingAcuteLoad,
  rollingChronicLoad,
  worseTier,
} from '../../domain';
import type {
  InboxNotification,
  SessionLog,
  SetLogEntry,
  SettingsState,
  SquadAthleteSummary,
  WellnessAnswers,
  WellnessLog,
} from '../../types';
import { CURRENT_ATHLETE_ID, mockAthletes } from '../mock/athletes';
import { squadSeedByAthleteId, plannerWeekSeed } from '../mock/coachContent';
import { mockExercises } from '../mock/exercises';
import { initialInbox } from '../mock/inbox';
import { arjunLoadHistorySeed, arjunPerformanceTrends, arjunPersonalBests, arjunSeasonTotals } from '../mock/loadHistory';
import { defaultSettings } from '../mock/settings';
import { todaySessionPlan, weekSchedule, type WeekScheduleDay } from '../mock/sessionPlans';
import type { CompleteSessionInput, CompleteSessionResult, Repository, SeasonTotals } from './types';

const LATENCY_MS = 280;
function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY_MS));
}

// ---- Mutable in-memory "database". This is the one object both the athlete-facing screens
// and the coach-facing screens read from, so a session completion is visible everywhere. ----
const db = {
  weekSchedule: weekSchedule.map((d) => ({ ...d })) as WeekScheduleDay[],
  wellnessToday: null as WellnessLog | null,
  readiness: 84, // shown on Home even before today's check-in, matching the design default
  sessionLogs: [] as SessionLog[],
  inbox: initialInbox.map((n) => ({ ...n })),
  settings: { ...defaultSettings } as SettingsState,
};

function currentAcuteAU(): number {
  return rollingAcuteLoad(db.weekSchedule.map((d) => d.loadAU));
}

function currentChronicAU(): number {
  const currentWeek = currentAcuteAU();
  return rollingChronicLoad([...arjunLoadHistorySeed.priorWeeklyTotalsAU, currentWeek]);
}

function buildLoadSummary() {
  const acute = currentAcuteAU();
  const chronic = currentChronicAU();
  const acwr = computeAcwr(acute, chronic);
  const trend = arjunLoadHistorySeed.weeklyAcwrTrendSeed.slice(0, -1).concat(acwr);
  return {
    athleteId: CURRENT_ATHLETE_ID,
    dateISO: new Date().toISOString().slice(0, 10),
    acute7dAU: acute,
    chronic28dAU: Math.round(chronic),
    acwr,
    ballsLast7d: arjunLoadHistorySeed.ballsLast7d,
    weeklyAcwrTrend: trend,
    weeklyBallsTrend: arjunLoadHistorySeed.ballsWeeklyTrend,
    riskTier: acwrTier(acwr),
    wellness7d: arjunLoadHistorySeed.wellnessLast7Days,
  };
}

export const mockRepository: Repository = {
  async getAthlete(athleteId) {
    const athlete = mockAthletes.find((a) => a.id === athleteId);
    if (!athlete) throw new Error(`Unknown athlete: ${athleteId}`);
    return delay(athlete);
  },

  async getTodaySession() {
    const exercises = todaySessionPlan.exerciseIds.map(
      (id) => mockExercises.find((e) => e.id === id)!,
    );
    return delay({ plan: todaySessionPlan, exercises });
  },

  async getExercise(exerciseId) {
    const exercise = mockExercises.find((e) => e.id === exerciseId);
    if (!exercise) throw new Error(`Unknown exercise: ${exerciseId}`);
    return delay(exercise);
  },

  async getWeekSchedule() {
    return delay(db.weekSchedule.map((d) => ({ ...d })));
  },

  async getLoadSummary() {
    return delay(buildLoadSummary());
  },

  async getPerformanceTrends() {
    return delay(arjunPerformanceTrends);
  },

  async getPersonalBests() {
    return delay(arjunPersonalBests);
  },

  async getSeasonTotals(): Promise<SeasonTotals> {
    return delay(arjunSeasonTotals);
  },

  async getTodayWellness() {
    return delay(db.wellnessToday);
  },

  async getReadinessState() {
    const checkedIn = db.wellnessToday !== null;
    const sorenessOutOf10 = checkedIn ? (6 - db.wellnessToday!.answers.soreness) * 2 : 2;
    return delay({ readiness: db.readiness, checkedIn, sorenessOutOf10 });
  },

  async submitWellness(athleteId, answers: WellnessAnswers) {
    const readiness = computeReadiness(answers);
    const log: WellnessLog = {
      id: `wellness-${Date.now()}`,
      athleteId,
      dateISO: new Date().toISOString().slice(0, 10),
      answers,
      readiness,
      sleepHours: 7.8,
      hrvMs: 48,
    };
    db.wellnessToday = log;
    db.readiness = readiness;
    return delay(log);
  },

  async completeSession(input: CompleteSessionInput): Promise<CompleteSessionResult> {
    const sRpeLoad = computeSRpeLoad(input.sessionRpe, input.durationMinutes);
    const sessionLog: SessionLog = {
      id: `session-${Date.now()}`,
      athleteId: input.athleteId,
      sessionPlanId: input.planId,
      startedAt: new Date(Date.now() - input.durationMinutes * 60_000).toISOString(),
      completedAt: new Date().toISOString(),
      setLogs: input.setLogs,
      sessionRpe: input.sessionRpe,
      sRpeLoad,
    };
    db.sessionLogs.push(sessionLog);

    const todayIndex = db.weekSchedule.findIndex((d) => d.state === 'today');
    if (todayIndex >= 0) {
      db.weekSchedule[todayIndex] = { ...db.weekSchedule[todayIndex], loadAU: sRpeLoad, state: 'done' };
    }

    return delay({ sessionLog, loadSummary: buildLoadSummary(), weekSchedule: db.weekSchedule.map((d) => ({ ...d })) });
  },

  async getInbox() {
    return delay(db.inbox.map((n) => ({ ...n })));
  },

  async markNotificationRead(_athleteId, notificationId): Promise<InboxNotification[]> {
    db.inbox = db.inbox.map((n) => (n.id === notificationId ? { ...n, read: true } : n));
    return delay(db.inbox.map((n) => ({ ...n })));
  },

  async markAllRead(): Promise<InboxNotification[]> {
    db.inbox = db.inbox.map((n) => ({ ...n, read: true }));
    return delay(db.inbox.map((n) => ({ ...n })));
  },

  async getSettings() {
    return delay({ ...db.settings });
  },

  async updateSettings(_athleteId, patch: Partial<SettingsState>) {
    db.settings = {
      ...db.settings,
      ...patch,
      notifications: { ...db.settings.notifications, ...patch.notifications },
      devices: { ...db.settings.devices, ...patch.devices },
    };
    return delay({ ...db.settings });
  },

  async getSquad(): Promise<SquadAthleteSummary[]> {
    const arjunLoad = buildLoadSummary();
    const arjunStatus = readinessStatus(db.readiness);
    const summaries: SquadAthleteSummary[] = mockAthletes.map((athlete) => {
      if (athlete.id === CURRENT_ATHLETE_ID) {
        return {
          athleteId: athlete.id,
          name: athlete.name,
          initials: athlete.initials,
          roleShort: athlete.role.slice(0, 4).toUpperCase(),
          roleLabel: athlete.roleLabel,
          readiness: db.readiness,
          acwr: arjunLoad.acwr,
          ballsLast7d: arjunLoad.ballsLast7d,
          riskTier: worseTier(arjunLoad.riskTier, arjunStatus.tier),
          note: 'Optimal · progressing well',
          recommendation: 'Full session as planned. Readiness optimal and load well managed. Good day to push power work.',
        };
      }
      const seed = squadSeedByAthleteId[athlete.id];
      return {
        athleteId: athlete.id,
        name: athlete.name,
        initials: athlete.initials,
        roleShort: athlete.role.slice(0, 4).toUpperCase(),
        roleLabel: athlete.roleLabel,
        readiness: seed.readiness,
        acwr: seed.acwr,
        ballsLast7d: seed.ballsLast7d,
        riskTier: seed.riskTier,
        note: seed.note,
        recommendation: seed.recommendation,
      };
    });
    return delay(summaries);
  },

  async getPlannerWeek() {
    return delay(plannerWeekSeed);
  },

  async sendMessage() {
    return delay(undefined);
  },
};
