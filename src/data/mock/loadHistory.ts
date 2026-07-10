import type { PerformanceTrend, PersonalBest } from '../../types';

/**
 * Only the current athlete (Arjun) has his load derived live from real sRPE math — see
 * mockRepository.ts. Everyone else in the squad is read-only seed data (no login flow
 * exists for them in this app), so their numbers are illustrative constants.
 */
export const arjunLoadHistorySeed = {
  /** Three completed weeks before the current one (oldest first), AU per week. */
  priorWeeklyTotalsAU: [1550, 1700, 1590],
  /** Bowling load is a separate discipline metric from sRPE load — logged, not derived. */
  ballsLast7d: 312,
  ballsWeeklyTrend: [280, 340, 260, 410, 470, 380, 360, 312],
  /** Historical 8-week ACWR chart seed; the final bar is replaced by the live-computed value. */
  weeklyAcwrTrendSeed: [0.93, 1.02, 0.88, 1.12, 1.28, 1.05, 1.01, 1.08],
  wellnessLast7Days: { avgSleepHours: 7.6, avgHrv: 46, avgSoreness: 2.4 },
};

export const arjunPerformanceTrends: PerformanceTrend[] = [
  { label: 'CMJ HEIGHT', value: '38', unit: 'cm', delta: '▲ +1.2 vs W22', deltaIsGood: true, weeklyBars: [58, 62, 60, 70, 74, 82] },
  { label: '30M SPRINT', value: '4.11', unit: 's', delta: '▼ -0.03 (faster)', deltaIsGood: true, weeklyBars: [80, 76, 78, 70, 66, 60] },
  { label: 'ACWR', value: '1.11', unit: '', delta: 'safe zone', deltaIsGood: true, weeklyBars: [52, 61, 44, 70, 66, 72] },
];

export const arjunPersonalBests: PersonalBest[] = [
  { label: 'Trap-Bar Deadlift', dateLabel: 'Set 4 Jul', value: '145', unit: 'kg', delta: '▲ +7.5', progressPct: 88 },
  { label: 'Counter-Movement Jump', dateLabel: 'Set 2 Jul', value: '38', unit: 'cm', delta: '▲ +1.2', progressPct: 76 },
  { label: '30m Sprint', dateLabel: 'Set 6 Jul', value: '4.11', unit: 's', delta: '▲ 0.03 faster', progressPct: 82 },
  { label: 'Yo-Yo IR1', dateLabel: 'Set 28 Jun', value: '19.6', unit: '', delta: '▲ +1.1', progressPct: 70 },
];

export const arjunSeasonTotals = {
  sessionsCompleted: 86,
  totalLoadAU: 32400,
  avgWeeklyAcwr: 1.06,
};
