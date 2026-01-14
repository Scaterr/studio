'use client';

import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { generateRecommendation } from '@/lib/actions';
import { useAppContext } from '@/context/app-context';
import { useToast } from '@/hooks/use-toast';
import type { FoodSafetyRecommendationOutput } from '@/ai/flows/food-safety-recommendation';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  foodName: z.string().min(2, { message: 'Food name must be at least 2 characters.' }),
  ingredients: z.string().min(3, { message: 'Please list at least one ingredient.' }),
  nutrition: z.string().optional(),
});

type ScanFormProps = {
  setRecommendation: (data: FoodSafetyRecommendationOutput | null) => void;
  setIsLoading: (loading: boolean) => void;
  isLoading: boolean;
};

export function ScanForm({ setRecommendation, setIsLoading, isLoading }: ScanFormProps) {
  const { userProfile, addScanToHistory } = useAppContext();
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      foodName: '',
      ingredients: '',
      nutrition: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendation(null);
    const formData = new FormData();
    formData.append('foodName', values.foodName);
    formData.append('ingredients', values.ingredients);
    formData.append('nutrition', values.nutrition || '');

    const result = await generateRecommendation(userProfile, formData);

    if (result.success && result.data) {
      setRecommendation(result.data);
      addScanToHistory({
        foodName: values.foodName,
        recommendation: result.data.recommendation,
        reasons: result.data.reasons,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unknown error occurred.',
      });
    }
    setIsLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Scan Details</CardTitle>
        <CardDescription>
          Manually enter the product details below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="foodName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Food Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Chocolate Chip Cookies" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="ingredients"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ingredients</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Flour, Sugar, Butter, Chocolate Chips, Nuts"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nutrition"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nutrition Facts</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., sugar: 20g, sodium: 150mg, fat: 12g"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Get Recommendation'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
