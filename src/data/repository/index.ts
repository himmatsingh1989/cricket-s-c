import { mockRepository } from './mockRepository';
import type { Repository } from './types';

export type { Repository, CompleteSessionInput, CompleteSessionResult, SeasonTotals } from './types';

// Swap this line for a real API-backed implementation later — nothing else in the app changes.
export const repository: Repository = mockRepository;
