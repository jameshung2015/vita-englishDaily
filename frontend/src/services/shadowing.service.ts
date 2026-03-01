/**
 * Shadowing Service
 * 管理跟读练习的业务逻辑
 */

import { ShadowingAttempt, ShadowingFeedback } from '@/types';
import { storage } from '@/lib/storage';
import { STORAGE_KEYS, SHADOWING_SCORE_RANGE } from '@/config/constants';

export class ShadowingService {
  /**
   * 生成Mock评分和反馈
   * 在实际应用中，这应该调用后端API进行真实的音频分析
   */
  static generateMockScoreAndFeedback(): {
    score: number;
    feedback: ShadowingFeedback[];
  } {
    const score = Math.floor(
      Math.random() * (SHADOWING_SCORE_RANGE.MOCK_MAX - SHADOWING_SCORE_RANGE.MOCK_MIN + 1) +
        SHADOWING_SCORE_RANGE.MOCK_MIN
    );

    const feedbackOptions: ShadowingFeedback[] = [
      {
        type: 'mispronounced',
        word: 'protests',
        message: 'Mispronounced protests. Listen to standard',
        severity: 'high',
      },
      {
        type: 'incorrect_stress',
        word: 'escalating',
        message: 'Incorrect stress on escalating.',
        severity: 'medium',
      },
      {
        type: 'excellent',
        message: 'Excellent fluency and pacing!',
        severity: 'low',
      },
    ];

    // 随机选择1-3条反馈
    const feedbackCount = Math.floor(Math.random() * 2) + 2; // 2-3
    const feedback = feedbackOptions
      .sort(() => Math.random() - 0.5)
      .slice(0, feedbackCount);

    return { score, feedback };
  }

  /**
   * 保存跟读尝试
   */
  static saveShadowingAttempt(attempt: ShadowingAttempt): boolean {
    try {
      const history = this.getShadowingHistory();
      history.push(attempt);
      storage.setItem(STORAGE_KEYS.SHADOWING_HISTORY, JSON.stringify(history));
      return true;
    } catch (e) {
      console.warn('Failed to save shadowing attempt', e);
      return false;
    }
  }

  /**
   * 获取跟读历史
   */
  static getShadowingHistory(): ShadowingAttempt[] {
    try {
      const data = storage.getItem(STORAGE_KEYS.SHADOWING_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('Failed to load shadowing history', e);
      return [];
    }
  }

  /**
   * 获取特定句子的尝试历史
   */
  static getAttemptsBySentence(sentenceId: string): ShadowingAttempt[] {
    const history = this.getShadowingHistory();
    return history.filter(attempt => attempt.sentenceId === sentenceId);
  }

  /**
   * 获取平均跟读分数
   */
  static getAverageScore(): number {
    const history = this.getShadowingHistory();
    if (history.length === 0) return 0;
    const total = history.reduce((acc, attempt) => acc + attempt.score, 0);
    return Math.round(total / history.length);
  }

  /**
   * 获取跟读统计
   */
  static getShadowingStats() {
    const history = this.getShadowingHistory();
    const scores = history.map(attempt => attempt.score);

    return {
      totalAttempts: history.length,
      averageScore: this.getAverageScore(),
      highestScore: scores.length > 0 ? Math.max(...scores) : 0,
      lowestScore: scores.length > 0 ? Math.min(...scores) : 0,
      uniqueSentences: new Set(history.map(h => h.sentenceId)).size,
    };
  }

  /**
   * 清空跟读历史
   */
  static clearHistory(): boolean {
    try {
      storage.removeItem(STORAGE_KEYS.SHADOWING_HISTORY);
      return true;
    } catch (e) {
      console.warn('Failed to clear shadowing history', e);
      return false;
    }
  }
}

export default ShadowingService;
