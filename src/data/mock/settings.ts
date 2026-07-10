import type { SettingsState } from '../../types';

export const defaultSettings: SettingsState = {
  notifications: {
    sessionReminders: true,
    loadAlerts: true,
    coachMessages: true,
    achievements: false,
  },
  units: 'metric',
  devices: {
    whoop: true,
    garmin: false,
  },
};
