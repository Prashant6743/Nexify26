"use client";
import React, { useState } from 'react';
import { dualityQuestions } from '@/lib/questions';
import GlowButton from './ui/GlowButton';

export default function QuizEngine({ onComplete }: { onComplete: (score: number) => void }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isVerified, setIsVerified] = useState(false);

  const question = dualityQuestions[currentIdx];
  const progressPercent = ((currentIdx) / dualityQuestions.length) * 100;

  const handleNext = () => {
    if (selected === null) return;

    if (!isVerified) {
      setIsVerified(true);
    } else {
      const newScore = selected === question.correctIndex ? score + 1 : score;
      if (currentIdx === dualityQuestions.length - 1) {
        onComplete(newScore);
      } else {
        setScore(newScore);
        setSelected(null);
        setIsVerified(false);
        setCurrentIdx(currentIdx + 1);
      }
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto px-6 py-8 overflow-y-auto relative z-20">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between font-label text-sm text-text-dim mb-2 uppercase tracking-widest">
          <span>Q{currentIdx + 1} of {dualityQuestions.length}</span>
          <span className="text-brand-lime">{Math.round((currentIdx / dualityQuestions.length) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 bg-grid-line/50 relative overflow-hidden rounded-full">
          <div
            className="absolute left-0 top-0 bottom-0 bg-brand-lime transition-all duration-500 rounded-full shadow-[0_0_10px_#C0FF00]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <h3 className="font-display text-lg sm:text-xl text-text-primary mb-5 leading-relaxed">
        {question.text}
      </h3>

      {/* Options */}
      <div className="flex flex-col gap-3 mb-5">
        {question.options.map((opt, i) => {
          const isCorrect = i === question.correctIndex;
          const isWrongChoice = isVerified && selected === i && !isCorrect;

          let btnClass = 'border-grid-line/50 hover:border-brand-purple/50 text-text-dim hover:text-white bg-void shadow-[2px_2px_0_#1A1A1A]';

          if (isVerified) {
            if (isCorrect) {
              btnClass = 'border-brand-lime bg-brand-lime/20 text-white font-bold shadow-[0_0_20px_rgba(192,255,0,0.4),6px_6px_0_#C0FF00] scale-[1.02]';
            } else if (isWrongChoice) {
              btnClass = 'border-red-500 bg-red-500/15 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.3),6px_6px_0_rgba(239,68,68,0.5)]';
            } else {
              btnClass = 'border-grid-line/20 text-text-dim/40 bg-void opacity-30 cursor-not-allowed';
            }
          } else if (selected === i) {
            btnClass = 'border-brand-lime bg-brand-lime/10 text-brand-lime shadow-[4px_4px_0_#C0FF00] -translate-y-1';
          }

          return (
            <button
              key={i}
              disabled={isVerified}
              onClick={() => setSelected(i)}
              className={`text-left p-4 border-2 transition-all duration-300 font-body text-sm rounded-xl flex items-center gap-3 ${btnClass}`}
            >
              {/* Letter badge */}
              <span className={`w-7 h-7 flex-shrink-0 rounded-lg flex items-center justify-center text-xs font-display font-bold border-2 transition-all ${
                isVerified && isCorrect
                  ? 'bg-brand-lime text-black border-brand-lime'
                  : isVerified && isWrongChoice
                  ? 'bg-red-500 text-white border-red-500'
                  : 'bg-void border-grid-line/50 text-text-dim'
              }`}>
                {isVerified && isCorrect ? '✓' : isVerified && isWrongChoice ? '✗' : String.fromCharCode(65 + i)}
              </span>
              <span className="leading-relaxed flex-1">{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback Banner — shows after verify */}
      {isVerified && (
        <div className={`mb-5 p-4 rounded-xl border-2 text-center font-display tracking-widest text-sm transition-all animate-in slide-in-from-bottom-2 duration-300 ${
          selected === question.correctIndex
            ? 'border-brand-lime bg-brand-lime/10 text-brand-lime shadow-[4px_4px_0_#C0FF00]'
            : 'border-red-500 bg-red-500/10 text-red-400 shadow-[4px_4px_0_rgba(239,68,68,0.5)]'
        }`}>
          {selected === question.correctIndex
            ? '✓ CORRECT! WELL DONE.'
            : '✗ INCORRECT — SEE CORRECT ANSWER ABOVE'}
        </div>
      )}

      {/* Button — always visible */}
      <GlowButton onClick={handleNext} disabled={selected === null} className="w-full">
        {!isVerified
          ? 'VERIFY ANSWER ✓'
          : currentIdx === dualityQuestions.length - 1
            ? 'SUBMIT PROOF →'
            : 'NEXT QUESTION →'}
      </GlowButton>
    </div>
  );
}
