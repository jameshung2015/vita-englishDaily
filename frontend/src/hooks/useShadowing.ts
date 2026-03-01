/**
 * useShadowing Hook
 * 管理跟读练习相关的状态和操作
 */

import { useState, useCallback } from 'react';
import { ShadowingAttempt, ShadowingFeedback } from '@/types';
import { ShadowingService } from '@/services';

// 简单的UUID生成函数
const generateId = () => `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

interface ShadowingState {
  isRecording: boolean;
  hasRecorded: boolean;
  score: number | null;
  feedback: ShadowingFeedback[];
}

export function useShadowing() {
  const [state, setState] = useState<ShadowingState>({
    isRecording: false,
    hasRecorded: false,
    score: null,
    feedback: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 开始/停止录音
  const toggleRecording = useCallback(async () => {
    try {
      setError(null);
      setState(prev => ({
        ...prev,
        isRecording: !prev.isRecording,
      }));

      if (!state.isRecording) {
        // 停止录音，生成评分和反馈
        setIsLoading(true);
        const { score, feedback } = ShadowingService.generateMockScoreAndFeedback();

        setState(prev => ({
          ...prev,
          isRecording: false,
          hasRecorded: true,
          score,
          feedback,
        }));
        setIsLoading(false);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to process recording';
      setError(message);
      setState(prev => ({
        ...prev,
        isRecording: false,
      }));
    }
  }, [state.isRecording]);

  // 重置录音状态
  const resetRecording = useCallback(() => {
    setState({
      isRecording: false,
      hasRecorded: false,
      score: null,
      feedback: [],
    });
    setError(null);
  }, []);

  // 保存尝试记录
  const saveAttempt = useCallback(
    (sentenceId: string) => {
      if (state.score === null) {
        setError('No attempt to save');
        return false;
      }

      try {
        setError(null);
        const attempt: ShadowingAttempt = {
          id: `attempt_${generateId()}`,
          sentenceId,
          score: state.score,
          feedback: state.feedback,
          recordedAt: Date.now(),
        };

        const success = ShadowingService.saveShadowingAttempt(attempt);
        if (success) {
          return true;
        }
        return false;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to save attempt';
        setError(message);
        return false;
      }
    },
    [state.score, state.feedback]
  );

  // 获取统计信息
  const getStats = useCallback(() => {
    return ShadowingService.getShadowingStats();
  }, []);

  // 获取句子历史
  const getSentenceAttempts = useCallback((sentenceId: string) => {
    return ShadowingService.getAttemptsBySentence(sentenceId);
  }, []);

  return {
    ...state,
    isLoading,
    error,
    toggleRecording,
    resetRecording,
    saveAttempt,
    getStats,
    getSentenceAttempts,
  };
}
