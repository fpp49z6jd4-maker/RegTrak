// @polaris/generated — edit with caution
import { useCallback, useState } from 'react';

/**
 * Syncs state with localStorage. Handles JSON serialization automatically.
 *
 * @returns [storedValue, setValue, removeValue]
 *
 * @example
 * const [theme, setTheme, clearTheme] = useLocalStorage('theme', 'light');
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)): void => {
      try {
        const next = value instanceof Function ? value(storedValue) : value;
        setStoredValue(next);
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // localStorage may be unavailable (private browsing, quota exceeded)
      }
    },
    [key, storedValue],
  );

  const removeValue = useCallback((): void => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch {
      // localStorage may be unavailable
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}
