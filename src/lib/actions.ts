
'use server';

import {
  getFoodSafetyRecommendation,
  FoodSafetyRecommendationInput,
} from '@/ai/flows/food-safety-recommendation';
import type { UserProfile } from '@/lib/types';

function parseNutrition(nutritionString: string): Record<string, string> {
  const nutrition: Record<string, string> = {};
  if (!nutritionString) return nutrition;

  nutritionString.split(',').forEach(pair => {
    const parts = pair.split(':');
    if (parts.length === 2) {
      const key = parts[0].trim();
      const value = parts[1].trim();
      if (key && value) {
        nutrition[key] = value;
      }
    }
  });
  return nutrition;
}

export async function generateRecommendation(
  userProfile: UserProfile,
  formData: FormData
) {
  try {
    const ingredients = (formData.get('ingredients') as string)
      .split(',')
      .map(i => i.trim())
      .filter(Boolean);

    const nutritionString = formData.get('nutrition') as string;
    const nutrition = parseNutrition(nutritionString);

    const foodData: FoodSafetyRecommendationInput = {
      ingredients,
      nutrition,
      healthConditions: userProfile.healthConditions,
      allergies: userProfile.allergies,
      dietaryPreference: userProfile.dietaryPreference,
    };

    const recommendation = await getFoodSafetyRecommendation(foodData);

    return { success: true, data: recommendation };
  } catch (error) {
    console.error('Error generating recommendation:', error);
    return {
      success: false,
      error: 'Failed to generate recommendation. Please try again.',
    };
  }
}
