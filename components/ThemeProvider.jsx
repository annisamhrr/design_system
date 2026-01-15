'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { themeColors } from '../theme';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('app-theme') || 'light';
    setTheme(saved);
    applyTheme(saved);
  }, []);

  const applyTheme = (name) => {
    const colors = themeColors[name] || themeColors.light;
    const root = document.documentElement;

    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });

    root.setAttribute('data-theme', name);
  };

  const changeTheme = (name) => {
    setTheme(name);
    localStorage.setItem('app-theme', name);
    applyTheme(name);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme: changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
