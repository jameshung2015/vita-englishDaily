/**
 * Vocabulary Types
 * 词汇相关类型定义
 */

export interface VocabularyCardProps {
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
  initialSaved?: boolean;
  onSaveToggle?: (word: string, saved: boolean) => void;
}
