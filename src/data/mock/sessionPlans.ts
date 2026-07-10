import type { SessionPlan } from '../../types';

export const todaySessionPlan: SessionPlan = {
  id: 'plan-lower-body-power',
  dateISO: new Date().toISOString().slice(0, 10),
  blockLabel: 'STRENGTH BLOCK 2 · DAY 1',
  title: 'Lower-Body Power',
  typeLabel: 'GYM · 55 MIN',
  intent: 'Prime the posterior chain, then express force. Keep bar speed high — stop a rep if it slows.',
  exerciseIds: [
    'trap-bar-deadlift',
    'nordic-curl',
    'pogo-jumps',
    'bulgarian-split-squat',
    'box-jump',
    'copenhagen-plank',
  ],
};

/** This week's schedule, used by the athlete Week tab and mirrored into the coach Planner. */
export interface WeekScheduleDay {
  dow: string;
  dayNumber: number;
  sessionName: string;
  tag: string;
  loadAU: number;
  note: string;
  state: 'done' | 'today' | 'rest';
}

export const weekSchedule: WeekScheduleDay[] = [
  { dow: 'MON', dayNumber: 1, sessionName: 'Upper-Body Push', tag: 'STRENGTH', loadAU: 384, state: 'done', note: 'Bench, incline DB, landmine press. Strong bar speed throughout.' },
  { dow: 'TUE', dayNumber: 2, sessionName: 'Speed & Agility', tag: 'SPEED', loadAU: 300, state: 'done', note: 'Max-velocity sprints + reactive change of direction on the outfield.' },
  { dow: 'WED', dayNumber: 3, sessionName: 'Recovery + Mobility', tag: 'RECOVERY', loadAU: 90, state: 'done', note: 'Light spin, hips & thoracic mobility, soft-tissue work. Deliberately easy.' },
  { dow: 'THU', dayNumber: 4, sessionName: 'Lower Pull & Trunk', tag: 'STRENGTH', loadAU: 410, state: 'done', note: 'RDL, hip thrust, anti-rotation core. Loaded the posterior chain hard.' },
  { dow: 'FRI', dayNumber: 5, sessionName: 'Nets + Throwing', tag: 'SKILL', loadAU: 220, state: 'done', note: 'Batting nets and fielding. Counts toward total load — kept the legs fresh.' },
  { dow: 'SAT', dayNumber: 6, sessionName: 'Lower-Body Power', tag: 'GYM · TODAY', loadAU: 0, state: 'today', note: 'Today’s session. Trap-bar deadlift, Nordic curl, pogo — 6 exercises, ~55 min.' },
  { dow: 'SUN', dayNumber: 7, sessionName: 'Rest day', tag: 'RECOVERY', loadAU: 0, state: 'rest', note: 'Full rest before the block resets on Monday. Sleep, food, hydrate.' },
];
