import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, GeneratedPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWorkoutPlan = async (prefs: UserPreferences): Promise<GeneratedPlan> => {
  const model = "gemini-2.5-flash";

  const prompt = `
    Create a comprehensive fitness plan for a user with the following details:
    - Fitness Level: ${prefs.fitnessLevel}
    - Primary Goal: ${prefs.goal}
    - Availability: ${prefs.daysPerWeek} days per week
    - Available Equipment: ${prefs.equipment}
    - Dietary Preference: ${prefs.dietType}

    1. WORKOUT: Create a realistic structured workout schedule.
    2. DIET: Create a sample 1-day meal plan that fits their goal (caloric deficit/surplus) and dietary preference. Include macros.

    Return the result strictly as JSON.
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          workout: {
            type: Type.OBJECT,
            properties: {
              planName: { type: Type.STRING },
              description: { type: Type.STRING },
              schedule: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.STRING, description: "e.g., Monday or Day 1" },
                    focus: { type: Type.STRING, description: "Main muscle groups or focus area" },
                    exercises: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          name: { type: Type.STRING },
                          sets: { type: Type.INTEGER },
                          reps: { type: Type.STRING, description: "e.g., '8-12' or 'Failure'" },
                          rest: { type: Type.STRING, description: "e.g., '60s'" },
                        },
                        required: ["name", "sets", "reps", "rest"],
                      },
                    },
                  },
                  required: ["day", "focus", "exercises"],
                },
              },
            },
            required: ["planName", "description", "schedule"],
          },
          diet: {
            type: Type.OBJECT,
            properties: {
              dailyCalories: { type: Type.INTEGER },
              macroSplit: { type: Type.STRING, description: "e.g. 40% Protein / 30% Carbs / 30% Fat" },
              hydrationGoal: { type: Type.STRING, description: "e.g. 3 Liters" },
              meals: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING, description: "Breakfast, Lunch, Dinner, Snack" },
                    name: { type: Type.STRING, description: "Meal name" },
                    description: { type: Type.STRING, description: "Brief ingredients list" },
                    calories: { type: Type.INTEGER },
                    protein: { type: Type.STRING },
                    carbs: { type: Type.STRING },
                    fats: { type: Type.STRING },
                  },
                  required: ["type", "name", "description", "calories", "protein", "carbs", "fats"]
                }
              }
            },
            required: ["dailyCalories", "macroSplit", "meals"]
          }
        },
        required: ["workout", "diet"],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(text) as GeneratedPlan;
};