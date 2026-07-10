import type { RiskTier } from '../theme/colors';
import type { WellnessAnswers } from '../types';

/**
 * Readiness formula from design/README.md Screen 5:
 * readiness = round(((sleep + energy + mood + (6 - soreness)) / 20) * 100)
 * Bands: >=80 optimal/green, >=60 moderate/amber, else low/red.
 */
export function computeReadiness(answers: WellnessAnswers): number {
  const { sleep, energy, mood, soreness } = answers;
  return Math.round(((sleep + energy + mood + (6 - soreness)) / 20) * 100);
}

export interface ReadinessStatus {
  tier: RiskTier;
  label: string; // "▲ optimal" etc, matches prototype copy
  note: string;
}

export function readinessStatus(readiness: number): ReadinessStatus {
  if (readiness >= 80) {
    return { tier: 'green', label: '▲ optimal', note: 'Recovered and ready to train hard today' };
  }
  if (readiness >= 60) {
    return { tier: 'amber', label: '● moderate', note: 'Train, but cap the intensity today' };
  }
  return { tier: 'red', label: '▼ low', note: 'Prioritise recovery — consider a lighter day' };
}
