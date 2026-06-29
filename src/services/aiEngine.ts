import { WorkoutPlan, MealLog } from '../types';

/**
 * GYMRAI AI Engine
 * Handles both local rule-based generation and Gemini API integration.
 */

// Local fallback for workout generation
export const generateLocalWorkout = (goals: string, muscles: string[], experience: string): Partial<WorkoutPlan> => {
  // Very basic local rule engine
  return {
    name: `${experience} ${muscles.join(', ')} Focus`,
    targetMuscleGroups: muscles,
    exercises: [
      {
        id: '1',
        name: 'Bench Press',
        targetMuscle: 'Chest',
        sets: 3,
        reps: 10,
        restSeconds: 90
      },
      {
        id: '2',
        name: 'Squat',
        targetMuscle: 'Legs',
        sets: 4,
        reps: 8,
        restSeconds: 120
      }
    ]
  };
};

export const generateWorkout = async (apiKey: string | null, goals: string, muscles: string[], experience: string) => {
  if (!apiKey) {
    return generateLocalWorkout(goals, muscles, experience);
  }

  // TODO: Call Gemini API using apiKey
  console.log("Calling Gemini API with key:", apiKey);
  return generateLocalWorkout(goals, muscles, experience);
};

export const parseMealNLP = async (apiKey: string | null, text: string): Promise<Partial<MealLog> | null> => {
  if (!apiKey) {
    throw new Error("Gemini API key is required for NLP food parsing.");
  }

  // TODO: Call Gemini API using apiKey to extract macros from text
  console.log("Parsing meal text with Gemini:", text);
  return {
    description: text,
    calories: 450,
    protein: 30,
    carbs: 40,
    fat: 15,
    source: 'nlp'
  };
};

export const chatWithCoach = async (apiKey: string | null, message: string, history: any[]): Promise<string> => {
  if (!apiKey) {
    // Local template fallback
    const lower = message.toLowerCase();
    if (lower.includes('rest')) return "For hypertrophy, aim for 90-120 seconds of rest between sets.";
    if (lower.includes('form')) return "Keep your core tight and control the eccentric (lowering) portion of the lift.";
    return "Keep pushing! Consistent effort over time is the key to evolving beyond your limits.";
  }

  // TODO: Call Gemini API
  console.log("Chatting with Gemini:", message);
  return "I am Coach Aegis (Gemini mode). How can I assist you today?";
};
