import type { RiskTier } from '../theme/colors';
import type { MessageTemplateSet } from '../types';

const TIER_RANK: Record<RiskTier, number> = { red: 0, amber: 1, green: 2 };

/** Worse-of-two-tiers combinator — an athlete flagged red on either readiness or ACWR is red overall. */
export function worseTier(a: RiskTier, b: RiskTier): RiskTier {
  return TIER_RANK[a] <= TIER_RANK[b] ? a : b;
}

export function compareTierThenReadinessAsc(
  a: { riskTier: RiskTier; readiness: number },
  b: { riskTier: RiskTier; readiness: number },
): number {
  const rankDiff = TIER_RANK[a.riskTier] - TIER_RANK[b.riskTier];
  if (rankDiff !== 0) return rankDiff;
  return a.readiness - b.readiness;
}

/**
 * Coach quick-reply templates, content-driven off the athlete's current flag tier.
 * design/README.md: "recommend implementing as a lookup table keyed by risk tier,
 * not per-athlete hardcoding."
 */
export const messageTemplatesByTier: Record<RiskTier, MessageTemplateSet> = {
  red: {
    alert:
      'Load flag triggered — acute workload is well above the 28-day average. Recommend pulling from today’s high-intensity work.',
    templates: [
      'Take today as recovery — no bowling.',
      'Come see me before the session.',
      'Swap to mobility + light skills only.',
    ],
  },
  amber: {
    alert: 'Approaching the load ceiling — markers are trending the wrong way. Worth keeping an eye on volume this week.',
    templates: [
      'Train as planned, but flag if sore.',
      'Keep bowling volume flat today.',
      'Prioritise sleep tonight — check in AM.',
    ],
  },
  green: {
    alert: 'All markers in range — cleared to train. Good window for a high-quality session.',
    templates: ['Green light — full session today.', 'Great numbers, keep it up.', 'Good day to push the power work.'],
  },
};

export function riskTierStatusLabel(tier: RiskTier): string {
  if (tier === 'red') return 'FLAGGED';
  if (tier === 'amber') return 'MONITOR';
  return 'READY';
}
