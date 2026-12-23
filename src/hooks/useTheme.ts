import { useEffect } from 'react';

export type Theme = 'dark';

export function useTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light');
    localStorage.setItem('portfolio-theme', 'dark');
  }, []);

  return { theme: 'dark' as Theme, toggleTheme: () => {} };
}
