import type { InboxNotification } from '../../types';

export const initialInbox: InboxNotification[] = [
  { id: 'm1', kind: 'coach', icon: 'C', title: 'S&C Coach', timeLabel: '8m', body: 'Green light — full session today. Great numbers, keep it up.', read: false, createdAt: new Date(Date.now() - 8 * 60_000).toISOString() },
  { id: 'm2', kind: 'alert', icon: '▲', title: 'Readiness optimal', timeLabel: '1h', body: 'You scored 84 this morning. Good day to push the power work.', read: false, createdAt: new Date(Date.now() - 60 * 60_000).toISOString() },
  { id: 'm3', kind: 'session', icon: '▶', title: 'Session reminder', timeLabel: '2h', body: 'Lower-Body Power at 10:00 — 6 exercises, ~55 min. Fuel up beforehand.', read: false, createdAt: new Date(Date.now() - 2 * 3600_000).toISOString() },
  { id: 'm4', kind: 'pb', icon: '★', title: 'New personal best', timeLabel: '2d', body: 'Trap-bar deadlift 145kg — up 7.5kg from your last block. Logged to your profile.', read: true, createdAt: new Date(Date.now() - 2 * 86_400_000).toISOString() },
  { id: 'm5', kind: 'load', icon: '≈', title: 'Weekly load summary', timeLabel: '3d', body: 'ACWR held at 1.06 across the week — squarely in the safe zone. Well managed.', read: true, createdAt: new Date(Date.now() - 3 * 86_400_000).toISOString() },
];
