'use client';

import React, { useEffect } from 'react';
import { mockVideoData, mockVocabularyList } from '@/data/mock';
import { VideoPlayer, TextStream, VocabularyCard, ShadowingMode } from '@/components/learning';
import { BookOpen } from 'lucide-react';
import { useLearning, useVocabulary } from '@/hooks';
import { VocabularyService } from '@/services';

/**
 * Home Page Component（改进版本）
 * - 使用useLearning hook管理学习状态
 * - 使用useVocabulary hook管理词汇
 * - 集成Service层
 * - 优化了组件逻辑
 * - 所有功能保留，结构更清晰
 */
export default function Home() {
  // 使用改进的hooks管理状态
  const { activeSentence, selectedWord, selectWord, selectSentence } = useLearning(mockVideoData);

  // 初始化词汇管理
  const { saveWord, deleteWord } = useVocabulary();

  // 初始化已保存的词汇
  useEffect(() => {
    mockVocabularyList.forEach(vocab => {
      if (vocab.saved) {
        VocabularyService.saveVocabulary(vocab);
      }
    });
  }, []);

  // 处理词汇收藏切换
  const handleVocabularySaveToggle = (word: string, saved: boolean) => {
    if (saved) {
      const vocab = mockVocabularyList.find(v => v.word === word);
      if (vocab) {
        saveWord(vocab);
      }
    } else {
      deleteWord(word);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto min-h-screen flex flex-col relative">
      {/* Header */}
      <header className="py-6 px-8 border-b border-stone-200/60 bg-white/50 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-amber-600 text-white p-2 rounded-lg shadow-sm">
            <BookOpen size={24} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-800 tracking-tight">
            Shadowing<span className="text-amber-600">Machine</span>
          </h1>
        </div>
        <div className="text-sm font-sans font-medium text-stone-500 uppercase tracking-widest bg-stone-100 px-3 py-1 rounded-full">
          Daily News Learner
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 relative">
        {/* Left Column: Content Area (Video + Text Stream) */}
        <section className="lg:col-span-8 space-y-8 relative">
          {/* Video Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200/80 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <h2 className="text-3xl font-serif font-bold text-stone-800 mb-6 leading-tight relative z-10">
              {mockVideoData.title}
            </h2>
            <div className="relative z-10">
              <VideoPlayer youtubeId={mockVideoData.youtubeId} />
            </div>
          </div>

          {/* Transcript Section */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200/80">
            <div className="flex items-center gap-2 mb-6 border-b border-stone-100 pb-4">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
              <h3 className="text-xl font-serif font-semibold text-stone-800">Transcript</h3>
            </div>
            <TextStream
              sentences={mockVideoData.sentences}
              onWordClick={selectWord}
              onSentenceClick={selectSentence}
              activeSentenceId={activeSentence?.id}
            />
          </div>
        </section>

        {/* Right Column: Vocabulary & Tools */}
        <aside className="lg:col-span-4 sticky top-28 self-start max-h-[calc(100vh-8rem)] overflow-y-auto no-scrollbar pb-8">
          {/* Core Vocabulary Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200/80 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
                <h3 className="text-xl font-serif font-semibold text-stone-800">Core Vocabulary</h3>
              </div>
              <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">
                {mockVocabularyList.length} words
              </span>
            </div>

            <div className="space-y-4">
              {mockVocabularyList.map((vocab, index) => (
                <VocabularyCard
                  key={index}
                  word={vocab.word}
                  phonetic={vocab.phonetic}
                  pos={vocab.pos}
                  meaning={vocab.meaning}
                  initialSaved={vocab.saved}
                  onSaveToggle={handleVocabularySaveToggle}
                />
              ))}
            </div>
          </div>

          {/* Quick Look Panel for Selected Words */}
          {selectedWord && !mockVocabularyList.find(v => v.word.toLowerCase() === selectedWord.text.toLowerCase()) && (
            <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-200/50 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <p className="text-sm font-sans text-amber-800/60 uppercase tracking-widest font-semibold mb-2">
                Quick Look
              </p>
              <h4 className="text-2xl font-serif text-amber-900 mb-1">{selectedWord.text}</h4>
              {selectedWord.meaning ? (
                <>
                  <div className="flex items-center gap-2 text-amber-700/80 font-sans text-sm mb-2">
                    <span>{selectedWord.phonetic}</span>
                    <span className="italic">{selectedWord.pos}</span>
                  </div>
                  <p className="text-amber-900 font-sans text-base">{selectedWord.meaning}</p>
                </>
              ) : (
                <p className="text-amber-800 font-sans text-sm italic">
                  No detailed dictionary entry available for this word.
                </p>
              )}
            </div>
          )}
        </aside>
      </main>

      {/* Shadowing Mode Modal */}
      {activeSentence && (
        <ShadowingMode sentence={activeSentence} onClose={() => selectSentence(null)} />
      )}
    </div>
  );
}
