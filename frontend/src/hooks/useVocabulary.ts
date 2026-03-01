/**
 * useVocabulary Hook
 * 管理词汇相关的状态和操作
 */

import { useState, useCallback } from 'react';
import { VocabularyData } from '@/types';
import { VocabularyService } from '@/services';

export function useVocabulary() {
  const [savedVocabulary, setSavedVocabulary] = useState<VocabularyData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 初始化：加载已保存的词汇
  const loadSavedVocabulary = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const vocab = VocabularyService.getAllSavedVocabulary();
      setSavedVocabulary(vocab);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vocabulary');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 保存单个词汇
  const saveWord = useCallback((vocab: VocabularyData) => {
    try {
      setError(null);
      const success = VocabularyService.saveVocabulary(vocab);
      if (success) {
        const updated = VocabularyService.getAllSavedVocabulary();
        setSavedVocabulary(updated);
        return true;
      }
      return false;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save word';
      setError(message);
      return false;
    }
  }, []);

  // 删除词汇
  const deleteWord = useCallback((word: string) => {
    try {
      setError(null);
      const success = VocabularyService.deleteVocabulary(word);
      if (success) {
        const updated = VocabularyService.getAllSavedVocabulary();
        setSavedVocabulary(updated);
        return true;
      }
      return false;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete word';
      setError(message);
      return false;
    }
  }, []);

  // 检查词汇是否已保存
  const isWordSaved = useCallback((word: string): boolean => {
    return VocabularyService.isVocabularySaved(word);
  }, []);

  // 获取词汇统计
  const getStats = useCallback(() => {
    return VocabularyService.getVocabularyStats();
  }, []);

  // 清空所有词汇
  const clearAll = useCallback(() => {
    try {
      setError(null);
      const success = VocabularyService.clearAllVocabulary();
      if (success) {
        setSavedVocabulary([]);
        return true;
      }
      return false;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to clear vocabulary';
      setError(message);
      return false;
    }
  }, []);

  return {
    savedVocabulary,
    isLoading,
    error,
    loadSavedVocabulary,
    saveWord,
    deleteWord,
    isWordSaved,
    getStats,
    clearAll,
  };
}
