import { useCallback, useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });

  const updateValue = useCallback((nextValue) => {
    setValue((current) => (typeof nextValue === 'function' ? nextValue(current) : nextValue));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Keep the in-memory value usable when browser storage is unavailable.
    }
  }, [key, value]);

  return [value, updateValue];
}
