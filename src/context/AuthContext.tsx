import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { mockUserProfile } from '../data/mockData';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'energyiq_auth_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    // Default demo logged-in user for quick review, can be toggled
    return mockUserProfile;
  });

  const isAuthenticated = !!user;

  const login = async (email: string, _pass: string): Promise<{ success: boolean; error?: string }> => {
    // Simulated mock authentication
    await new Promise((res) => setTimeout(res, 400));
    if (!email || !email.includes('@')) {
      return { success: false, error: 'Please enter a valid email address.' };
    }
    const loggedUser: UserProfile = {
      ...mockUserProfile,
      email: email.trim().toLowerCase(),
      name: email.split('@')[0].replace('.', ' ').replace(/^./, (str) => str.toUpperCase()),
    };
    setUser(loggedUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(loggedUser));
    return { success: true };
  };

  const register = async (name: string, email: string, _pass: string): Promise<{ success: boolean; error?: string }> => {
    await new Promise((res) => setTimeout(res, 450));
    if (!name.trim()) return { success: false, error: 'Full name is required.' };
    if (!email || !email.includes('@')) return { success: false, error: 'Valid email is required.' };

    const newUser: UserProfile = {
      ...mockUserProfile,
      name: name.trim(),
      email: email.trim().toLowerCase(),
    };
    setUser(newUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
