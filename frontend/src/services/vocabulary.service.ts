/**
 * Vocabulary Service
 * 管理词汇的业务逻辑
 */

import { VocabularyData } from '@/types';
import { storage } from '@/lib/storage';
import { STORAGE_KEYS } from '@/config/constants';

export class VocabularyService {
  /**
   * 获取所有保存的词汇
   */
  static getAllSavedVocabulary(): VocabularyData[] {
    try {
      const data = storage.getItem(STORAGE_KEYS.VOCABULARY_LIST);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('Failed to load vocabulary from storage', e);
      return [];
    }
  }

  /**
   * 保存单个词汇
   */
  static saveVocabulary(vocab: VocabularyData): boolean {
    try {
      const allVocab = this.getAllSavedVocabulary();
      const existingIndex = allVocab.findIndex(v => v.word === vocab.word);

      if (existingIndex >= 0) {
        allVocab[existingIndex] = {
          ...allVocab[existingIndex],
          ...vocab,
          saved: true,
        };
      } else {
        allVocab.push({
          ...vocab,
          saved: true,
        });
      }

      storage.setItem(STORAGE_KEYS.VOCABULARY_LIST, JSON.stringify(allVocab));
      return true;
    } catch (e) {
      console.warn('Failed to save vocabulary', e);
      return false;
    }
  }

  /**
   * 删除单个词汇（取消保存）
   */
  static deleteVocabulary(word: string): boolean {
    try {
      const allVocab = this.getAllSavedVocabulary();
      const filtered = allVocab.filter(v => v.word !== word);
      storage.setItem(STORAGE_KEYS.VOCABULARY_LIST, JSON.stringify(filtered));
      return true;
    } catch (e) {
      console.warn('Failed to delete vocabulary', e);
      return false;
    }
  }

  /**
   * 检查词汇是否已保存
   */
  static isVocabularySaved(word: string): boolean {
    const allVocab = this.getAllSavedVocabulary();
    return allVocab.some(v => v.word === word);
  }

  /**
   * 批量保存词汇
   */
  static saveBatchVocabulary(vocabs: VocabularyData[]): boolean {
    try {
      const allVocab = this.getAllSavedVocabulary();

      vocabs.forEach(vocab => {
        const existingIndex = allVocab.findIndex(v => v.word === vocab.word);
        if (existingIndex >= 0) {
          allVocab[existingIndex] = { ...allVocab[existingIndex], ...vocab };
        } else {
          allVocab.push(vocab);
        }
      });

      storage.setItem(STORAGE_KEYS.VOCABULARY_LIST, JSON.stringify(allVocab));
      return true;
    } catch (e) {
      console.warn('Failed to batch save vocabulary', e);
      return false;
    }
  }

  /**
   * 获取词汇统计
   */
  static getVocabularyStats() {
    const allVocab = this.getAllSavedVocabulary();
    return {
      totalCount: allVocab.length,
      savedCount: allVocab.filter(v => v.saved).length,
      reviewedCount: allVocab.filter(v => v.reviewCount && v.reviewCount > 0).length,
      averageReviewCount: allVocab.reduce((acc, v) => acc + (v.reviewCount || 0), 0) / (allVocab.length || 1),
    };
  }

  /**
   * 清空所有词汇
   */
  static clearAllVocabulary(): boolean {
    try {
      storage.removeItem(STORAGE_KEYS.VOCABULARY_LIST);
      return true;
    } catch (e) {
      console.warn('Failed to clear vocabulary', e);
      return false;
    }
  }
}

export default VocabularyService;
