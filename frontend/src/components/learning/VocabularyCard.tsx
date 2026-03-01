'use client';

import React, { useState } from 'react';
import { Bookmark, BookmarkCheck, Volume2 } from 'lucide-react';
import { VocabularyCardProps } from '@/types/vocabulary.types';

/**
 * VocabularyCard Component
 * - 显示词汇卡片
 * - 支持收藏功能
 * - 改进的类型安全性
 */
export default function VocabularyCard({
  word,
  phonetic,
  pos,
  meaning,
  initialSaved = false,
  onSaveToggle,
}: VocabularyCardProps & { onSaveToggle?: (word: string, saved: boolean) => void }) {
  const [saved, setSaved] = useState(initialSaved);

  const toggleSave = () => {
    const newState = !saved;
    setSaved(newState);
    onSaveToggle?.(word, newState);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-5 mb-4 hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4">
        <button
          onClick={toggleSave}
          className="text-stone-400 hover:text-amber-600 transition-colors focus:outline-none"
          aria-label={saved ? 'Remove from wordbook' : 'Save to wordbook'}
        >
          {saved ? (
            <BookmarkCheck className="text-amber-600 fill-amber-100" size={24} />
          ) : (
            <Bookmark size={24} />
          )}
        </button>
      </div>

      <div className="pr-8">
        <h3 className="text-2xl font-serif text-stone-800 mb-1 flex items-center gap-3">
          {word}
          <button
            className="text-stone-400 hover:text-blue-600 transition-colors group-hover:opacity-100 opacity-0 focus:outline-none"
            aria-label={`Pronounce ${word}`}
          >
            <Volume2 size={20} />
          </button>
        </h3>

        <div className="flex items-center gap-3 text-stone-500 font-sans text-sm mb-3">
          <span className="bg-stone-100 px-2 py-0.5 rounded text-stone-600 font-medium tracking-wide">
            {phonetic}
          </span>
          <span className="italic text-stone-400 font-medium">{pos}</span>
        </div>

        <p className="text-stone-700 font-sans text-base leading-relaxed">{meaning}</p>
      </div>
    </div>
  );
}
