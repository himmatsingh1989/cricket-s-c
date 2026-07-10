export type OnboardingStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  StepRole: undefined;
  StepFormatLevel: undefined;
  StepGoals: undefined;
  StepBaseline: undefined;
  StepSummary: undefined;
};

export type AthleteTabParamList = {
  Home: undefined;
  Train: undefined;
  Load: undefined;
  Week: undefined;
};

export type AthleteRootStackParamList = {
  Tabs: undefined;
  WellnessCheckin: undefined;
  SessionOverview: undefined;
  ActiveExercise: undefined;
  ExerciseDetail: { exerciseId: string };
  SessionComplete: undefined;
  Profile: undefined;
  Settings: undefined;
  Inbox: undefined;
};

export type CoachTabParamList = {
  Squad: undefined;
  Planner: undefined;
};

export type CoachRootStackParamList = {
  Tabs: undefined;
  PlayerDetail: { athleteId: string };
  MessageComposer: { athleteId: string };
};
