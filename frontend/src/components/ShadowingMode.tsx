'use client';

import React, { useState } from 'react';
import { Mic, MicOff, RefreshCw, Volume2, Info } from 'lucide-react';
import clsx from 'clsx';
import { SentenceData } from '@/data/mock';

interface ShadowingModeProps {
  sentence: SentenceData;
  onClose: () => void;
}

export default function ShadowingMode({ sentence, onClose }: ShadowingModeProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const handleRecordToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      setHasRecorded(true);
      // Mock score generation after recording stops
      setScore(Math.floor(Math.random() * 20) + 75); // 75-94 score range for demo
    } else {
      setIsRecording(true);
      setHasRecorded(false);
      setScore(null);
    }
  };

  const resetRecording = () => {
    setHasRecorded(false);
    setScore(null);
  };

  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#fcfbf9] rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-stone-100 px-6 py-4 flex items-center justify-between border-b border-stone-200">
          <h2 className="text-xl font-serif text-stone-800 font-semibold flex items-center gap-2">
            <Mic size={20} className="text-amber-600" />
            Shadowing Practice
          </h2>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 font-sans text-sm font-medium transition-colors"
          >
            Close
          </button>
        </div>

        <div className="p-8">
          {/* Target Sentence Area */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <button className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors shadow-sm">
                <Volume2 size={24} />
              </button>
              <div className="flex-1">
                <p className="text-3xl font-serif text-stone-800 leading-snug tracking-wide">
                   {/* Mock visual feedback on words if recorded */}
                   {sentence.words.map((w, i) => (
                      <span key={i} className={clsx(
                        "mr-2 transition-colors duration-300",
                        hasRecorded && (i === 3 ? "text-amber-600 font-medium underline decoration-amber-400/50" : i === 7 ? "text-red-600 font-medium underline decoration-red-400/50" : "text-green-600")
                      )}>
                        {w.text}
                      </span>
                   ))}
                </p>
                <p className="text-lg font-sans text-stone-500 mt-2">{sentence.translation}</p>
              </div>
            </div>
          </div>

          {/* Feedback Area (Visible after recording) */}
          {hasRecorded && score !== null && (
            <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm mb-8 animate-in slide-in-from-bottom-4 fade-in duration-300">
               <div className="flex items-start gap-6">
                 <div className="flex flex-col items-center justify-center shrink-0">
                    <div className="w-20 h-20 rounded-full border-4 border-amber-500 flex items-center justify-center mb-2">
                      <span className="text-2xl font-bold font-sans text-amber-600">{score}</span>
                    </div>
                    <span className="text-xs font-sans text-stone-500 uppercase tracking-wider font-semibold">Score</span>
                 </div>
                 <div className="flex-1 space-y-3">
                    <h4 className="text-lg font-medium text-stone-800 flex items-center gap-2">
                      <Info size={18} className="text-blue-500" />
                      Feedback
                    </h4>
                    <ul className="text-sm font-sans text-stone-600 space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        Mispronounced <strong>protests</strong>. <button className="text-blue-600 hover:underline ml-1">Listen to standard</button>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                        Incorrect stress on <strong>escalating</strong>.
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Excellent fluency and pacing!
                      </li>
                    </ul>
                 </div>
               </div>
            </div>
          )}

          {/* Controls Area */}
          <div className="flex flex-col items-center justify-center gap-4">
             <button
               onClick={handleRecordToggle}
               className={clsx(
                 "flex items-center justify-center w-20 h-20 rounded-full shadow-lg transition-all duration-300 group",
                 isRecording
                   ? "bg-red-500 text-white animate-pulse shadow-red-500/40"
                   : "bg-amber-500 text-white hover:bg-amber-600 hover:scale-105 shadow-amber-500/40"
               )}
             >
               {isRecording ? <MicOff size={32} /> : <Mic size={32} />}
             </button>

             <p className="text-stone-500 font-sans text-sm font-medium">
               {isRecording ? "Recording... Click to stop" : hasRecorded ? "Click to try again" : "Click to start shadowing"}
             </p>

             {hasRecorded && (
                <button onClick={resetRecording} className="flex items-center gap-2 text-stone-500 hover:text-stone-800 transition-colors mt-2 text-sm font-medium">
                  <RefreshCw size={16} />
                  Reset
                </button>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
