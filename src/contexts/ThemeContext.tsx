import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

export type ThemeType = 'theme1' | 'theme2' | 'theme3';

export interface Theme {
  id: ThemeType;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    accent: string;
    border: string;
  };
  fonts: {
    primary: string;
    secondary: string;
  };
  layout: 'minimal' | 'sidebar' | 'grid';
  spacing: 'compact' | 'normal' | 'spacious';
}

export const themes: Record<ThemeType, Theme> = {
  theme1: {
    id: 'theme1',
    name: 'Light Minimal',
    colors: {
      primary: '#2563eb',
      secondary: '#64748b',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#0f172a',
      textSecondary: '#475569',
      accent: '#3b82f6',
      border: '#e2e8f0',
    },
    fonts: {
      primary: 'Inter, system-ui, sans-serif',
      secondary: 'Inter, system-ui, sans-serif',
    },
    layout: 'minimal',
    spacing: 'normal',
  },
  theme2: {
    id: 'theme2',
    name: 'Dark Sidebar',
    colors: {
      primary: '#f59e0b',
      secondary: '#6b7280',
      background: '#111827',
      surface: '#1f2937',
      text: '#f9fafb',
      textSecondary: '#d1d5db',
      accent: '#fbbf24',
      border: '#374151',
    },
    fonts: {
      primary: 'Playfair Display, serif',
      secondary: 'Inter, system-ui, sans-serif',
    },
    layout: 'sidebar',
    spacing: 'compact',
  },
  theme3: {
    id: 'theme3',
    name: 'Colorful Cards',
    colors: {
      primary: '#ec4899',
      secondary: '#8b5cf6',
      background: '#fef3c7',
      surface: '#ffffff',
      text: '#1f2937',
      textSecondary: '#4b5563',
      accent: '#06d6a0',
      border: '#f3e8ff',
    },
    fonts: {
      primary: 'Pacifico, cursive',
      secondary: 'Poppins, sans-serif',
    },
    layout: 'grid',
    spacing: 'spacious',
  },
};

interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (themeId: ThemeType) => void;
  isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentThemeId, setCurrentThemeId] = useState<ThemeType>('theme1');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('selectedTheme') as ThemeType;
    if (savedTheme && themes[savedTheme]) {
      setCurrentThemeId(savedTheme);
    }
  }, []);

  // Apply theme to document root
  useEffect(() => {
    const theme = themes[currentThemeId];
    const root = document.documentElement;
    
    // Set CSS custom properties
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    root.style.setProperty('--font-primary', theme.fonts.primary);
    root.style.setProperty('--font-secondary', theme.fonts.secondary);
    
    // Add theme class to body
    document.body.className = `theme-${currentThemeId} layout-${theme.layout} spacing-${theme.spacing}`;
  }, [currentThemeId]);

  const setTheme = (themeId: ThemeType) => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentThemeId(themeId);
      localStorage.setItem('selectedTheme', themeId);
      
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 150);
  };

  const value: ThemeContextType = {
    currentTheme: themes[currentThemeId],
    setTheme,
    isTransitioning,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
