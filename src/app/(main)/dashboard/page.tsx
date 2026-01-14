'use client';

import { useState } from 'react';
import { ScanForm } from '@/components/dashboard/scan-form';
import { RecommendationCard } from '@/components/dashboard/recommendation-card';
import type { FoodSafetyRecommendationOutput } from '@/ai/flows/food-safety-recommendation';

export default function DashboardPage() {
  const [recommendation, setRecommendation] = useState<FoodSafetyRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-headline">Food Safety Scanner</h1>
        <p className="text-muted-foreground">
          Enter food details to get an AI-powered safety recommendation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        <ScanForm 
          setRecommendation={setRecommendation} 
          setIsLoading={setIsLoading} 
          isLoading={isLoading}
        />
        <RecommendationCard recommendation={recommendation} isLoading={isLoading} />
      </div>
    </div>
  );
}
