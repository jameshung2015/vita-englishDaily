/**
 * useLocalStorage Hook
 * 与本地存储交互的Hook
 */

import { useState, useEffect, useCallback } from 'react';
import { storage } from '@/lib/storage';

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void, () => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = storage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Failed to read from localStorage for key "${key}":`, error);
      return initialValue;
    }
  });

  // 更新存储的值
  const setValue = useCallback(
    (value: T) => {
      try {
        setStoredValue(value);
        storage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.warn(`Failed to write to localStorage for key "${key}":`, error);
      }
    },
    [key]
  );

  // 清除存储的值
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      storage.removeItem(key);
    } catch (error) {
      console.warn(`Failed to remove from localStorage for key "${key}":`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}
