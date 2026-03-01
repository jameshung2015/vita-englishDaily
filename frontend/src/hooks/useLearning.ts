/**
 * useLearning Hook
 * 管理整个学习模块的状态
 */

import { useState, useCallback, useEffect } from 'react';
import { SentenceData, WordData, VideoData } from '@/types';
import { LearningProgressService } from '@/services';

interface LearningState {
  activeSentence: SentenceData | null;
  selectedWord: WordData | null;
  currentVideo: VideoData | null;
}

export function useLearning(initialVideo?: VideoData) {
  const [state, setState] = useState<LearningState>({
    activeSentence: null,
    selectedWord: null,
    currentVideo: initialVideo || null,
  });

  // 选择单词
  const selectWord = useCallback((word: WordData | null) => {
    setState(prev => ({
      ...prev,
      selectedWord: word,
    }));

    if (word) {
      LearningProgressService.recordActivity();
    }
  }, []);

  // 选择句子
  const selectSentence = useCallback((sentence: SentenceData | null) => {
    setState(prev => ({
      ...prev,
      activeSentence: sentence,
    }));

    if (sentence) {
      LearningProgressService.recordActivity();
    }
  }, []);

  // 设置当前视频
  const setCurrentVideo = useCallback((video: VideoData) => {
    setState(prev => ({
      ...prev,
      currentVideo: video,
    }));
  }, []);

  // 清空选择
  const clearSelection = useCallback(() => {
    setState(prev => ({
      ...prev,
      activeSentence: null,
      selectedWord: null,
    }));
  }, []);

  // 初始化进度记录
  useEffect(() => {
    LearningProgressService.recordActivity();
  }, []);

  return {
    ...state,
    selectWord,
    selectSentence,
    setCurrentVideo,
    clearSelection,
  };
}
