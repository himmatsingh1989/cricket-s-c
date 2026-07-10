import type { RiskTier } from '../theme/colors';

/**
 * sRPE training load, the standard sports-science session load unit (arbitrary units, AU).
 * design/README.md Screen 9: "sRPE training load (RPE x minutes, shown in AU)".
 */
export function computeSRpeLoad(rpe: number, durationMinutes: number): number {
  return Math.round(rpe * durationMinutes);
}

/** Sum of daily sRPE loads over the most recent 7 days (today inclusive, oldest-first array in). */
export function rollingAcuteLoad(last7DaysAU: number[]): number {
  return last7DaysAU.reduce((sum, v) => sum + v, 0);
}

/**
 * Chronic load as a 4-week rolling average of weekly (acute) totals — the standard "coupled"
 * ACWR method. Pass the 4 most recent weekly totals, oldest first.
 */
export function rollingChronicLoad(last4WeeklyTotalsAU: number[]): number {
  if (last4WeeklyTotalsAU.length === 0) return 0;
  return rollingAcuteLoad(last4WeeklyTotalsAU) / last4WeeklyTotalsAU.length;
}

/** Acute:chronic workload ratio — the standard sports-science injury-risk metric. */
export function computeAcwr(acuteAU: number, chronicAU: number): number {
  if (chronicAU <= 0) return 0;
  return Math.round((acuteAU / chronicAU) * 100) / 100;
}

/**
 * Safe zone is 0.8-1.3 (design/README.md Load tab). Outside 0.6-1.5 is a hard flag;
 * the band in between is "approaching" (amber).
 */
export function acwrTier(acwr: number): RiskTier {
  if (acwr >= 0.8 && acwr <= 1.3) return 'green';
  if (acwr >= 0.6 && acwr < 1.5) return 'amber';
  return 'red';
}

export function acwrStatusNote(acwr: number): string {
  const tier = acwrTier(acwr);
  if (tier === 'green') return 'In the safe zone';
  if (tier === 'amber') return acwr > 1.3 ? 'Approaching the load ceiling' : 'Below usual training load';
  return acwr > 1.3 ? 'Spike risk — well above chronic load' : 'Undertrained — chronic load has dropped sharply';
}
