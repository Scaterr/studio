export type UserProfile = {
  healthConditions: string[];
  allergies: string[];
  dietaryPreference: 'veg' | 'non-veg';
};

export type Recommendation = 'Safe' | 'Caution' | 'Avoid';

export type ScanHistoryItem = {
  id: string;
  foodName: string;
  recommendation: Recommendation;
  reasons: string[];
  scannedAt: Date;
};
