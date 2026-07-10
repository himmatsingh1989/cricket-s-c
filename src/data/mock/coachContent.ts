import type { PlannerDay, RiskTier } from '../../types';

/**
 * Squad summaries for everyone except the current athlete (Arjun) — his own row is derived
 * live from his real load/wellness data in mockRepository so the coach view and his own
 * Load tab never disagree. Everyone else has no login flow in this app, so their numbers
 * are illustrative seed content (as design/README.md notes the prototype's numbers are).
 */
export const squadSeedByAthleteId: Record<
  string,
  { readiness: number; acwr: number; ballsLast7d: number; riskTier: RiskTier; note: string; recommendation: string }
> = {
  'r-sharma': {
    readiness: 41,
    acwr: 1.48,
    ballsLast7d: 398,
    riskTier: 'red',
    note: 'ACWR spike · high bowling load',
    recommendation:
      'Pull from today’s bowling. Spike in acute load — cap to recovery + light skills. Reassess tomorrow AM.',
  },
  'k-patel': {
    readiness: 54,
    acwr: 1.36,
    ballsLast7d: 305,
    riskTier: 'red',
    note: 'Poor sleep 2 nights · sore',
    recommendation: 'Reduce intensity. Two nights broken sleep and elevated soreness — swap power work for tempo + mobility.',
  },
  'a-nair': {
    readiness: 63,
    acwr: 1.29,
    ballsLast7d: 352,
    riskTier: 'amber',
    note: 'Approaching load ceiling',
    recommendation: 'Train as planned but monitor. ACWR at upper edge of safe zone — keep bowling volume flat this week.',
  },
  'd-verma': {
    readiness: 68,
    acwr: 1.18,
    ballsLast7d: 0,
    riskTier: 'amber',
    note: 'HRV down vs baseline',
    recommendation: 'Green to train. HRV slightly suppressed — favour strength over conditioning today, prioritise sleep.',
  },
  'm-singh': {
    readiness: 88,
    acwr: 0.96,
    ballsLast7d: 0,
    riskTier: 'green',
    note: 'Fresh · recovered',
    recommendation: 'Full session as planned. Fully recovered — good candidate for a high-intensity speed block.',
  },
  's-iyer': {
    readiness: 80,
    acwr: 1.04,
    ballsLast7d: 0,
    riskTier: 'green',
    note: 'Ready to train',
    recommendation: 'Full session as planned. All markers in range.',
  },
};

export const plannerWeekSeed: PlannerDay[] = [
  { dateISO: '', dow: 'MON', dayNumber: 1, sessionName: 'Upper-Body Push', subLabel: 'Full squad · gym', loadAU: 384, loadCeilingAU: 450, flaggedCount: 0, isToday: false, isRest: false, roster: [{ name: 'Full squad', riskTier: 'green', plan: 'strength' }] },
  { dateISO: '', dow: 'TUE', dayNumber: 2, sessionName: 'Speed & Agility', subLabel: 'Outfield · sprints', loadAU: 300, loadCeilingAU: 450, flaggedCount: 1, isToday: false, isRest: false, roster: [
    { name: 'R. Sharma', riskTier: 'red', plan: 'modified' },
    { name: 'K. Patel', riskTier: 'green', plan: 'full' },
    { name: 'M. Singh', riskTier: 'green', plan: 'full' },
    { name: 'S. Iyer', riskTier: 'green', plan: 'full' },
  ] },
  { dateISO: '', dow: 'WED', dayNumber: 3, sessionName: 'Recovery + Mobility', subLabel: 'Light · optional bowling', loadAU: 90, loadCeilingAU: 450, flaggedCount: 0, isToday: false, isRest: false, roster: [{ name: 'Full squad', riskTier: 'green', plan: 'recovery' }] },
  { dateISO: '', dow: 'THU', dayNumber: 4, sessionName: 'Lower Pull & Trunk', subLabel: 'Full squad · gym', loadAU: 410, loadCeilingAU: 450, flaggedCount: 2, isToday: false, isRest: false, roster: [
    { name: 'R. Sharma', riskTier: 'red', plan: 'strength only' },
    { name: 'K. Patel', riskTier: 'red', plan: 'reduced' },
    { name: 'A. Nair', riskTier: 'amber', plan: 'monitor' },
    { name: 'Rest', riskTier: 'green', plan: 'as planned' },
  ] },
  { dateISO: '', dow: 'FRI', dayNumber: 5, sessionName: 'Nets + Throwing', subLabel: 'Skills · match prep', loadAU: 220, loadCeilingAU: 450, flaggedCount: 1, isToday: false, isRest: false, roster: [
    { name: 'A. Nair', riskTier: 'amber', plan: 'capped volume' },
    { name: 'Batters', riskTier: 'green', plan: 'full nets' },
    { name: 'Keepers', riskTier: 'green', plan: 'full' },
  ] },
  { dateISO: '', dow: 'SAT', dayNumber: 6, sessionName: 'Lower-Body Power', subLabel: 'Today · gym', loadAU: 340, loadCeilingAU: 450, flaggedCount: 2, isToday: true, isRest: false, roster: [
    { name: 'R. Sharma', riskTier: 'red', plan: 'pulled' },
    { name: 'K. Patel', riskTier: 'red', plan: 'tempo swap' },
    { name: 'A. Kohli', riskTier: 'green', plan: 'full' },
    { name: 'M. Singh', riskTier: 'green', plan: 'full' },
  ] },
  { dateISO: '', dow: 'SUN', dayNumber: 7, sessionName: 'Rest day', subLabel: 'Full recovery', loadAU: 0, loadCeilingAU: 450, flaggedCount: 0, isToday: false, isRest: true, roster: [{ name: 'Full squad', riskTier: 'green', plan: 'rest' }] },
];
