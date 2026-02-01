"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useTheme } from 'next-themes';

type FontSize = 'normal' | 'small' | 'large';

interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
}

interface AppearanceState {
  colors: ThemeColors;
  fontSize: FontSize;
}

interface AppearanceContextType {
  appearance: AppearanceState;
  setAppearance: (appearance: AppearanceState) => void;
  resetAppearance: () => void;
}

const defaultLightColors: ThemeColors = {
  primary: "210 29% 24%",
  secondary: "204 64% 53%",
  background: "220 17% 95%",
};

const defaultState: AppearanceState = {
  colors: defaultLightColors,
  fontSize: 'normal',
};

const AppearanceContext = createContext<AppearanceContextType | undefined>(undefined);

export const AppearanceProvider = ({ children }: { children: ReactNode }) => {
  const [appearance, setAppearanceState] = useState<AppearanceState>(defaultState);
  const { theme } = useTheme();

  useEffect(() => {
    try {
      const storedAppearance = localStorage.getItem('statwise-appearance');
      if (storedAppearance) {
        setAppearanceState(JSON.parse(storedAppearance));
      }
    } catch (error) {
      console.error("Failed to parse appearance from localStorage", error);
    }
  }, []);

  const applyStyles = useCallback((newAppearance: AppearanceState) => {
    const root = document.documentElement;

    if (theme === 'light') {
        root.style.setProperty('--primary', newAppearance.colors.primary);
        root.style.setProperty('--secondary', newAppearance.colors.secondary);
        root.style.setProperty('--background', newAppearance.colors.background);
    } else {
        root.style.removeProperty('--primary');
        root.style.removeProperty('--secondary');
        root.style.removeProperty('--background');
    }

    const htmlElement = document.querySelector('html');
    if (htmlElement) {
        htmlElement.classList.remove('font-size-small', 'font-size-normal', 'font-size-large');
        if (newAppearance.fontSize) {
          htmlElement.classList.add(`font-size-${newAppearance.fontSize}`);
        } else {
          htmlElement.classList.add(`font-size-normal`);
        }
    }

    try {
      localStorage.setItem('statwise-appearance', JSON.stringify(newAppearance));
    } catch (error) {
        console.error("Failed to save appearance to localStorage", error);
    }
  }, [theme]);

  useEffect(() => {
    applyStyles(appearance);
  }, [appearance, applyStyles]);
  
  const setAppearance = (newAppearance: AppearanceState) => {
    setAppearanceState(newAppearance);
  };

  const resetAppearance = () => {
    setAppearanceState(defaultState);
  }

  return (
    <AppearanceContext.Provider value={{ appearance, setAppearance, resetAppearance }}>
      {children}
    </AppearanceContext.Provider>
  );
};

export const useAppearance = () => {
  const context = useContext(AppearanceContext);
  if (context === undefined) {
    throw new Error('useAppearance must be used within an AppearanceProvider');
  }
  return context;
};