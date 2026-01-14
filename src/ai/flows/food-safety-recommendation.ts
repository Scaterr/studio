'use server';
/**
 * @fileOverview An AI agent that provides food safety recommendations based on user health conditions and food label data.
 *
 * - getFoodSafetyRecommendation - A function that handles the food safety recommendation process.
 * - FoodSafetyRecommendationInput - The input type for the getFoodSafetyRecommendation function.
 * - FoodSafetyRecommendationOutput - The return type for the getFoodSafetyRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FoodSafetyRecommendationInputSchema = z.object({
  ingredients: z
    .array(z.string())
    .describe('A list of ingredients extracted from the food label.'),
  nutrition: z
    .record(z.string(), z.string())
    .describe('A key-value pair of nutritional information from the food label.'),
  healthConditions: z
    .array(z.string())
    .describe('A list of health conditions of the user.'),
  allergies: z.array(z.string()).describe('A list of allergies of the user.'),
  dietaryPreference: z
    .enum(['veg', 'non-veg'])
    .describe('The dietary preference of the user.'),
});

export type FoodSafetyRecommendationInput = z.infer<
  typeof FoodSafetyRecommendationInputSchema
>;

const FoodSafetyRecommendationOutputSchema = z.object({
  recommendation: z
    .enum(['Safe', 'Caution', 'Avoid'])
    .describe('The safety recommendation for the food item.'),
  reasons: z
    .array(z.string())
    .describe('The reasons for the safety recommendation.'),
});

export type FoodSafetyRecommendationOutput = z.infer<
  typeof FoodSafetyRecommendationOutputSchema
>;

export async function getFoodSafetyRecommendation(
  input: FoodSafetyRecommendationInput
): Promise<FoodSafetyRecommendationOutput> {
  return foodSafetyRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'foodSafetyRecommendationPrompt',
  input: {schema: FoodSafetyRecommendationInputSchema},
  output: {schema: FoodSafetyRecommendationOutputSchema},
  prompt: `You are a food safety expert. You will analyze the ingredients and nutritional information of a food item and provide a safety recommendation based on the user's health conditions, allergies, and dietary preferences.

  The recommendation should be one of the following:
  - Safe: The food item is safe for the user to consume.
  - Caution: The food item should be consumed with caution.
  - Avoid: The food item should be avoided by the user.

  Provide clear reasons for the recommendation.

  Here's the information about the food and the user:

  Ingredients: {{ingredients}}
  Nutrition: {{nutrition}}
  Health Conditions: {{healthConditions}}
  Allergies: {{allergies}}
  Dietary Preference: {{dietaryPreference}}
  {
    "recommendation": "Safe",
    "reasons": []
  }
  {
    "recommendation": "Caution",
    "reasons": []
  }
  {
    "recommendation": "Avoid",
    "reasons": []
  }
  Based on the above, generate a JSON object with 'recommendation' and 'reasons' keys for the current food and user.
`,
});

const foodSafetyRecommendationFlow = ai.defineFlow(
  {
    name: 'foodSafetyRecommendationFlow',
    inputSchema: FoodSafetyRecommendationInputSchema,
    outputSchema: FoodSafetyRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
