'use client';

import React, { useState } from 'react';
import { SentenceData, WordData } from '@/types';
import clsx from 'clsx';
import { Volume2, Languages } from 'lucide-react';
import { ANIMATION_DURATION } from '@/config/constants';

interface TextStreamProps {
  sentences: SentenceData[];
  onWordClick: (word: WordData) => void;
  onSentenceClick: (sentence: SentenceData) => void;
  activeSentenceId?: string;
}

/**
 * TextStream Component（改进版本）
 * - 支持单词和句子交互
 * - 词汇分级标记
 * - 双字幕显示/隐藏切换
 * - 可访问性功能改进
 */
export default function TextStream({
  sentences,
  onWordClick,
  onSentenceClick,
  activeSentenceId,
}: TextStreamProps) {
  const [showTranslation, setShowTranslation] = useState(true);

  return (
    <div className="space-y-4">
      {/* 双字幕控制按钮 */}
      <div className="flex justify-end">
        <button
          onClick={() => setShowTranslation(!showTranslation)}
          className={clsx(
            'flex items-center gap-2 px-4 py-2 rounded-lg font-sans text-sm transition-all',
            showTranslation
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          )}
          aria-label={showTranslation ? 'Hide translation' : 'Show translation'}
        >
          <Languages size={16} />
          <span>{showTranslation ? '隐藏中文' : '显示中文'}</span>
        </button>
      </div>

      {/* 句子列表 */}
      <div className="flex flex-col gap-6 font-serif text-lg leading-relaxed tracking-wide">
        {sentences.map((sentence) => (
          <div
            key={sentence.id}
            className={clsx(
              'p-4 rounded-lg transition-colors cursor-pointer group',
              activeSentenceId === sentence.id
                ? 'bg-[#f5f0e6] shadow-sm border border-[#e8dcc4]'
                : 'hover:bg-[#fcfbf9]'
            )}
            onClick={() => onSentenceClick(sentence)}
          >
            <div className="flex items-start gap-2">
              <button
                className="mt-1 text-gray-400 hover:text-blue-600 transition-colors shrink-0 opacity-0 group-hover:opacity-100"
                aria-label="Play sentence audio"
              >
                <Volume2 size={16} />
              </button>
              <div className="flex flex-wrap gap-x-1 gap-y-2">
                {sentence.words.map((word, idx) => (
                  <span
                    key={`${word.id}_${idx}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onWordClick(word);
                    }}
                    className={clsx(
                      'cursor-pointer transition-colors pb-[1px]',
                      word.level === 'core' &&
                        'border border-amber-600/40 bg-amber-50/50 px-1 rounded text-amber-900 font-medium hover:bg-amber-100',
                      word.level === 'collocation' &&
                        'underline decoration-blue-400/50 decoration-2 underline-offset-4 text-slate-800 hover:text-blue-700',
                      word.level === 'normal' && 'hover:text-amber-700'
                    )}
                    role="button"
                    tabIndex={0}
                  >
                    {word.text}
                  </span>
                ))}
              </div>
            </div>
            {showTranslation && (
              <div className="mt-2 ml-6 text-sm font-sans text-gray-500 tracking-normal">
                {sentence.translation}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
