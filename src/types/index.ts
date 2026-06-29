export type Units = 'kg' | 'lbs';

export interface UserSettings {
  units: Units;
  advancedMode: boolean;
  geminiApiKey: string | null;
  theme: 'dark'; // Always dark for GYMRAI
}

export interface UserProfile {
  id: string; // Firebase Auth UID
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  level: number;
  settings: UserSettings;
  macroTargets: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  dailyIntake: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  metrics: {
    waterIntakeLiters: number;
    sleepHours: number;
    powerOutput: number;
    restingHeartRate: number;
  };
}

export interface Exercise {
  id: string;
  name: string;
  targetMuscle: string;
  sets: number;
  reps: number;
  weight?: number; // Target weight or last used weight
  restSeconds: number;
  
  // Advanced Mode fields
  rpe?: number;
  tempo?: string;
  estimated1RM?: number;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  targetMuscleGroups: string[];
  exercises: Exercise[];
  createdAt: string; // ISO date string
  scheduledDays: number[]; // 0 = Sunday, 1 = Monday, etc.
}

export interface ExerciseSetLog {
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
  rpe?: number;
}

export interface ExerciseLog {
  exerciseId: string;
  name: string;
  setsCompleted: ExerciseSetLog[];
}

export interface WorkoutSession {
  id: string;
  workoutPlanId: string;
  name: string;
  date: string; // ISO date string
  startTime: string;
  endTime?: string;
  durationMinutes?: number;
  exercises: ExerciseLog[];
  completed: boolean;
  notes?: string;
}

export interface MealLog {
  id: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: string; // ISO date string
  source: 'manual' | 'nlp';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'coach';
  content: string;
  timestamp: string; // ISO date string
}
