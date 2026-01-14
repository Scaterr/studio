'use client';

import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { UserProfile, ScanHistoryItem, Recommendation } from '@/lib/types';

interface AppContextType {
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  scanHistory: ScanHistoryItem[];
  addScanToHistory: (item: Omit<ScanHistoryItem, 'id' | 'scannedAt'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialProfile: UserProfile = {
  healthConditions: ['diabetes'],
  allergies: ['nuts'],
  dietaryPreference: 'veg',
};

const initialHistory: ScanHistoryItem[] = [
  {
    id: '1',
    foodName: 'Chocolate Chip Cookies',
    recommendation: 'Avoid',
    reasons: ['High sugar content, not suitable for diabetes.', 'Contains nuts.'],
    scannedAt: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: '2',
    foodName: 'Greek Yogurt',
    recommendation: 'Safe',
    reasons: ['Good source of protein.'],
    scannedAt: new Date(new Date().setDate(new Date().getDate() - 2)),
  },
    {
    id: '3',
    foodName: 'Salted Pretzels',
    recommendation: 'Caution',
    reasons: ['High sodium content. Consume in moderation.'],
    scannedAt: new Date(new Date().setDate(new Date().getDate() - 3)),
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile>(initialProfile);
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>(initialHistory);

  const addScanToHistory = (item: Omit<ScanHistoryItem, 'id' | 'scannedAt'>) => {
    const newItem: ScanHistoryItem = {
      ...item,
      id: new Date().toISOString(),
      scannedAt: new Date(),
    };
    setScanHistory(prevHistory => [newItem, ...prevHistory]);
  };

  return (
    <AppContext.Provider value={{ userProfile, setUserProfile, scanHistory, addScanToHistory }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
