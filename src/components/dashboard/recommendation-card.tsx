'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangle, CheckCircle2, XCircle, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FoodSafetyRecommendationOutput } from '@/ai/flows/food-safety-recommendation';

type RecommendationCardProps = {
  recommendation: FoodSafetyRecommendationOutput | null;
  isLoading: boolean;
};

const recommendationConfig = {
  Safe: {
    title: 'Safe to Eat',
    Icon: CheckCircle2,
    className: 'text-green-600',
    bgClassName: 'bg-green-50',
    description: 'This food appears to be safe for you based on your profile.'
  },
  Caution: {
    title: 'Eat with Caution',
    Icon: AlertTriangle,
    className: 'text-amber-600',
    bgClassName: 'bg-amber-50',
    description: 'Consume this food with caution. See reasons below.'
  },
  Avoid: {
    title: 'Not Recommended',
    Icon: XCircle,
    className: 'text-red-600',
    bgClassName: 'bg-red-50',
    description: 'It is recommended to avoid this food. See reasons below.'
  },
};

function LoadingState() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-center">
                    <Skeleton className="h-16 w-16 rounded-full" />
                </div>
                <Skeleton className="h-6 w-1/2 mx-auto" />
                <Skeleton className="h-4 w-full" />
                <div className="space-y-2 pt-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </div>
            </CardContent>
        </Card>
    )
}

function InitialState() {
    return (
         <Card className="flex flex-col items-center justify-center text-center p-8 h-full">
            <Bot className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-headline">Awaiting Analysis</h3>
            <p className="text-muted-foreground">
                Your AI-powered recommendation will appear here once you submit the food details.
            </p>
        </Card>
    )
}


export function RecommendationCard({ recommendation, isLoading }: RecommendationCardProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (!recommendation) {
    return <InitialState />;
  }

  const config = recommendationConfig[recommendation.recommendation];

  return (
    <Card className={cn('shadow-lg', config.bgClassName)}>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">AI Recommendation</CardTitle>
        <CardDescription>Powered by our advanced food safety analysis.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center text-center space-y-4">
          <config.Icon className={cn('h-16 w-16', config.className)} />
          <h3 className={cn('text-2xl font-bold', config.className)}>{config.title}</h3>
          <p className="text-muted-foreground">{config.description}</p>
        </div>

        {recommendation.reasons.length > 0 && (
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Reasons:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {recommendation.reasons.map((reason, index) => (
                <li key={index}>{reason}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
