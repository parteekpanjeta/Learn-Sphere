import { useMemo } from 'react';
import { ThemeContext } from './themeContext.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('learnsphere-theme', 'light');
  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

