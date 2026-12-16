"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type AppTheme = "light" | "dark";

interface ThemeContextValue {
  themeOverride: AppTheme | null;
  setThemeOverride: (t: AppTheme) => void;
  toggleTheme: (currentEffective: AppTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  themeOverride: null,
  setThemeOverride: () => {},
  toggleTheme: () => {},
});

const THEME_KEY = "insuro_theme_pref";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeOverride, setThemeOverrideState] = useState<AppTheme | null>(() => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "dark" || saved === "light" ? saved : "light";
  });

  const setThemeOverride = (t: AppTheme) => {
    setThemeOverrideState(t);
    if (typeof window !== "undefined") {
      localStorage.setItem(THEME_KEY, t);
    }
  };

  const toggleTheme = (currentEffective: AppTheme) => {
    const next: AppTheme = currentEffective === "dark" ? "light" : "dark";
    setThemeOverride(next);
  };

  useEffect(() => {
    if (themeOverride) {
      document.documentElement.setAttribute("data-app-theme", themeOverride);
    }
  }, [themeOverride]);

  return (
    <ThemeContext.Provider value={{ themeOverride, setThemeOverride, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  return useContext(ThemeContext);
}
