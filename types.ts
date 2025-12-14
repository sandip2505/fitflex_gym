export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  planName: string;
  description: string;
  schedule: WorkoutDay[];
}

export interface DietMeal {
  type: string; // Breakfast, Lunch, Dinner, Snack
  name: string;
  description: string;
  calories: number;
  protein: string;
  carbs: string;
  fats: string;
}

export interface DietPlan {
  dailyCalories: number;
  macroSplit: string; // e.g., "40% Protein, 40% Carbs, 20% Fat"
  hydrationGoal: string;
  meals: DietMeal[];
}

export interface GeneratedPlan {
  workout: WorkoutPlan;
  diet: DietPlan;
}

export interface UserPreferences {
  fitnessLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  goal: 'Weight Loss' | 'Muscle Gain' | 'Endurance' | 'Strength';
  daysPerWeek: number;
  equipment: 'Full Gym' | 'Dumbbells Only' | 'Bodyweight';
  dietType: 'Standard' | 'Vegetarian' | 'Vegan' | 'Keto' | 'Paleo' | 'Pescatarian';
}