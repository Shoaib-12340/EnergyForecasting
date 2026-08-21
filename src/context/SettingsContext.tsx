import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { mockUserProfile, mockHouseholds } from '../data/mockData';
import { apiService } from '../services/api';

interface SettingsContextType {
  profile: UserProfile;
  households: typeof mockHouseholds;
  selectedHouseId: string;
  setSelectedHouseId: (id: string) => void;
  updateProfile: (updated: Partial<UserProfile>) => Promise<void>;
  isLoading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(mockUserProfile);
  const [households, setHouseholds] = useState(mockHouseholds);
  const [selectedHouseId, setSelectedHouseId] = useState('REFIT_HOUSE_02');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const p = await apiService.getUserProfile();
        const h = await apiService.getHouseholds();
        setProfile(p);
        setHouseholds(h);
      } catch (err) {
        console.error('Failed to load profile:', err);
      }
    };
    load();
  }, []);

  const updateProfile = async (updated: Partial<UserProfile>) => {
    setIsLoading(true);
    try {
      const res = await apiService.updateUserProfile(updated);
      setProfile(res);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SettingsContext.Provider
      value={{
        profile,
        households,
        selectedHouseId,
        setSelectedHouseId,
        updateProfile,
        isLoading,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
