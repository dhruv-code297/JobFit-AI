import { useState, useCallback } from 'react';
import { useToastContext } from '../context/ToastContext';

/**
 * Custom hook for toast notifications
 */
export const useToast = () => {
  return useToastContext();
};

/**
 * Custom hook for loading state
 */
export const useLoading = (initialState = false) => {
  const [isLoading, setIsLoading] = useState(initialState);

  const startLoading = useCallback(() => setIsLoading(true), []);
  const stopLoading = useCallback(() => setIsLoading(false), []);
  const toggleLoading = useCallback(() => setIsLoading((prev) => !prev), []);

  return { isLoading, startLoading, stopLoading, toggleLoading };
};

/**
 * Custom hook for theme management
 */
export const useTheme = () => {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const newValue = !prev;
      localStorage.setItem('theme', newValue ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', newValue);
      return newValue;
    });
  }, []);

  return { isDark, toggleTheme };
};
