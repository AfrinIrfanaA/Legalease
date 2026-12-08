import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";
import type { SettingsLanguage } from "@/lib/settings-i18n";

type Theme = "dark" | "light" | "system";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: SettingsLanguage;
  setLanguage: (language: SettingsLanguage) => void;
};

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
  language: "english",
  setLanguage: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "ui-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  );
  const [language, setLanguageState] = useState<SettingsLanguage>(
    () => (localStorage.getItem("lawmate-language") as SettingsLanguage) || "english"
  );

  useLayoutEffect(() => {
    const root = window.document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const appliedTheme = theme === "system"
        ? mediaQuery.matches ? "dark" : "light"
        : theme;
      root.classList.remove("light", "dark");
      root.classList.add(appliedTheme);
      root.style.colorScheme = appliedTheme;
    };
    applyTheme();
    if (theme === "system") mediaQuery.addEventListener("change", applyTheme);
    return () => mediaQuery.removeEventListener("change", applyTheme);
  }, [theme]);

  useEffect(() => {
    const languageCodes: Record<SettingsLanguage, string> = {
      english: "en",
      hindi: "hi",
      marathi: "mr",
      tamil: "ta",
      telugu: "te",
    };
    window.document.documentElement.lang = languageCodes[language];
  }, [language]);

  const updateTheme = useCallback((nextTheme: Theme) => {
    localStorage.setItem(storageKey, nextTheme);
    setTheme(nextTheme);
  }, [storageKey]);
  const updateLanguage = useCallback((nextLanguage: SettingsLanguage) => {
    localStorage.setItem("lawmate-language", nextLanguage);
    setLanguageState(nextLanguage);
  }, []);
  const value = useMemo(() => ({
    theme,
    setTheme: updateTheme,
    language,
    setLanguage: updateLanguage,
  }), [theme, updateTheme, language, updateLanguage]);

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
