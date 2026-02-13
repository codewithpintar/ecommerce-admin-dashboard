import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type ThemeMode = 'auto' | 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  themeMode: ThemeMode;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const getTimeBasedTheme = (): Theme => {
  const hour = new Date().getHours();
  // Dark mode from 6 PM (18:00) to 6 AM (6:00)
  return hour >= 18 || hour < 6 ? 'dark' : 'light';
};

const applyThemeToDOM = (newTheme: Theme) => {
  if (newTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [themeMode, setThemeModeState] = useState<ThemeMode>('auto');
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    const savedMode = localStorage.getItem('themeMode') as ThemeMode | null;
    const mode = savedMode || 'auto';
    
    setThemeModeState(mode);
    
    let initialTheme: Theme;
    if (mode === 'auto') {
      initialTheme = getTimeBasedTheme();
    } else {
      initialTheme = mode;
    }
    
    setTheme(initialTheme);
    applyThemeToDOM(initialTheme);
    setIsInitialized(true);
    
    if (!savedMode) {
      localStorage.setItem('themeMode', 'auto');
    }
  }, []);

  // Auto theme update interval
  useEffect(() => {
    if (!isInitialized || themeMode !== 'auto') return;

    const checkAndUpdateTheme = () => {
      const timeBasedTheme = getTimeBasedTheme();
      if (timeBasedTheme !== theme) {
        setTheme(timeBasedTheme);
        applyThemeToDOM(timeBasedTheme);
      }
    };

    // Check every minute
    const interval = setInterval(checkAndUpdateTheme, 60000);

    return () => clearInterval(interval);
  }, [themeMode, theme, isInitialized]);

  const toggleTheme = () => {
    let newMode: ThemeMode;
    let newTheme: Theme;

    if (themeMode === 'auto') {
      // Auto -> Light
      newMode = 'light';
      newTheme = 'light';
    } else if (themeMode === 'light') {
      // Light -> Dark
      newMode = 'dark';
      newTheme = 'dark';
    } else {
      // Dark -> Auto
      newMode = 'auto';
      newTheme = getTimeBasedTheme();
    }

    setThemeModeState(newMode);
    setTheme(newTheme);
    applyThemeToDOM(newTheme);
    localStorage.setItem('themeMode', newMode);
  };

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    localStorage.setItem('themeMode', mode);
    
    const newTheme = mode === 'auto' ? getTimeBasedTheme() : mode;
    setTheme(newTheme);
    applyThemeToDOM(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, themeMode, toggleTheme, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
