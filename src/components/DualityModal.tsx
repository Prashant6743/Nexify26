"use client";
import React, { useState } from 'react';
import QuizEngine from './QuizEngine';
import GlowButton from './ui/GlowButton';
import { X, Lock, CheckCircle2, ExternalLink } from 'lucide-react';

export default function DualityModal({ isOpen, onClose, onSuccess }: { isOpen: boolean, onClose: () => void, onSuccess: () => void }) {
  const [status, setStatus] = useState<'idle' | 'quiz' | 'pass' | 'fail'>('idle');

  if (!isOpen) return null;

  const handleComplete = (score: number) => {
    if (score >= 3) {
      setStatus('pass');
      onSuccess(); // mark as completed immediately
    } else {
      setStatus('fail');
    }
  };

  const handleClose = () => {
    setStatus('idle');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-void/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className={`relative w-full max-w-2xl bg-void border-4 overflow-hidden shadow-2xl transition-all duration-300 rounded-2xl max-h-[90vh] flex flex-col ${
        status === 'fail' ? 'border-brand-purple shadow-[8px_8px_0_#B000FF]' :
        status === 'pass' ? 'border-brand-lime shadow-[8px_8px_0_#C0FF00]' :
        'border-grid-line'
      }`}>

        {/* Header */}
        <div className="flex justify-between items-center px-5 py-4 border-b-4 border-grid-line bg-void relative z-20 flex-shrink-0">
          <div className="font-label text-brand-lime text-base tracking-widest flex items-center gap-2">
            ◈ PROOF OF INTELLECT
            {status === 'pass' && <span className="ml-2 text-xs bg-brand-lime text-black px-2 py-0.5 rounded-full font-bold">PASSED ✓</span>}
          </div>
          <button onClick={handleClose} className="text-text-dim hover:text-white transition-colors bg-grid-line p-1 rounded-md">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 relative bg-void">
          <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none mix-blend-overlay" />

          {/* IDLE */}
          {status === 'idle' && (
            <div className="flex items-center justify-center p-8 min-h-[400px]">
              <div className="text-center w-full max-w-md acrylic-purple rounded-3xl border-2 border-brand-purple p-8">
                <div className="flex justify-center mb-6 text-brand-purple">
                  <Lock size={56} strokeWidth={2} />
                </div>
                <h2 className="font-display text-2xl mb-4 text-white uppercase tracking-wider">DUALITY TASK INITIATED</h2>
                <p className="font-body text-sm text-text-primary mb-8 leading-relaxed bg-void/50 p-4 rounded-xl">
                  Answer <strong className="text-brand-lime">3 out of 5</strong> AI-themed questions correctly to unlock the Duality AI Challenge Track signup instructions.
                </p>
                <GlowButton onClick={() => setStatus('quiz')} className="w-full">BEGIN ASSESSMENT</GlowButton>
              </div>
            </div>
          )}

          {/* QUIZ */}
          {status === 'quiz' && (
            <div className="w-full text-white z-20 py-2 relative">
              <QuizEngine onComplete={handleComplete} />
            </div>
          )}

          {/* PASS — Full instruction panel */}
          {status === 'pass' && (
            <div className="p-6 z-20 relative animate-in slide-in-from-bottom-4 duration-500">
              {/* Success badge */}
              <div className="flex items-center gap-4 mb-6 acrylic-lime p-4 rounded-2xl border-2 border-brand-lime shadow-[4px_4px_0_#B000FF]">
                <div className="text-brand-lime flex-shrink-0">
                  <CheckCircle2 size={40} strokeWidth={2} />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-white drop-shadow-[2px_2px_0_#C0FF00]">INTELLECT VERIFIED!</h2>
                  <p className="font-body text-sm text-text-primary">Your access to Duality AI Challenge has been unlocked.</p>
                </div>
              </div>

              {/* Instruction card */}
              <div className="bg-[#050508] border-2 border-grid-line rounded-2xl p-5 space-y-5 mb-5">
                <div className="flex items-start gap-3">
                  <span className="text-brand-lime text-xl flex-shrink-0">👋🏻</span>
                  <div>
                    <p className="font-display text-white text-lg tracking-wide mb-1">Hey everyone!</p>
                    <p className="font-body text-sm text-text-primary leading-relaxed">
                      To remain eligible for <span className="text-brand-lime font-bold">exclusive goodies & benefits 🎁</span>, all participants must complete the Duality AI signup.
                    </p>
                  </div>
                </div>

                <div className="bg-brand-lime/10 border border-brand-lime/30 rounded-xl p-3 font-body text-sm text-brand-lime">
                  ➡️ <strong>Team leaders</strong> — ensure every team member signs up individually and submits the form.
                </div>

                <p className="font-display text-white tracking-widest text-base border-b border-dashed border-grid-line pb-3">
                  ✅ TASK: DUALITY AI CHALLENGE TRACK SIGNUP
                </p>

                {/* Step 1 */}
                <div className="flex gap-4 items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center font-display text-white text-sm font-bold shadow-[2px_2px_0_#C0FF00]">1</span>
                  <div className="flex-1">
                    <p className="font-display text-white text-sm tracking-widest mb-2">SIGN UP HERE:</p>
                    <a
                      href="https://falcon.duality.ai/auth/sign-up?utm_source=hackathon&utm_medium=instructions&utm_campaign=Nexify"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-brand-lime text-xs font-bold hover:text-white transition-colors bg-void border border-brand-lime/40 rounded-lg px-3 py-2 break-all"
                    >
                      <ExternalLink size={14} className="flex-shrink-0" />
                      falcon.duality.ai/auth/sign-up
                    </a>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4 items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center font-display text-white text-sm font-bold shadow-[2px_2px_0_#C0FF00]">2</span>
                  <div className="flex-1">
                    <p className="font-display text-white text-sm tracking-widest">TAKE A SCREENSHOT OF YOUR SIGNUP CONFIRMATION</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-4 items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center font-display text-white text-sm font-bold shadow-[2px_2px_0_#C0FF00]">3</span>
                  <div className="flex-1">
                    <p className="font-display text-white text-sm tracking-widest mb-2">SUBMIT YOUR SCREENSHOT HERE:</p>
                    <a
                      href="https://forms.gle/geLTvrMi7koV5Cgs6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[#00F5FF] text-xs font-bold hover:text-white transition-colors bg-void border border-[#00F5FF]/40 rounded-lg px-3 py-2"
                    >
                      <ExternalLink size={14} className="flex-shrink-0" />
                      forms.gle/geLTvrMi7koV5Cgs6
                    </a>
                  </div>
                </div>
              </div>

              {/* Unstop Register CTA */}
              <a
                href="https://unstop.com/hackathons/nexify26-school-of-engineering-and-technology-sushant-university-gurgaon-1666023"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 font-display text-lg text-black bg-brand-lime border-4 border-black shadow-[6px_6px_0_#B000FF] hover:-translate-y-1 hover:shadow-[8px_8px_0_#B000FF] transition-all duration-200 rounded-xl mb-2"
              >
                <ExternalLink size={20} />
                REGISTER ON UNSTOP →
              </a>
              <p className="text-center font-body text-xs text-text-dim uppercase tracking-widest">Please complete this at the earliest to avoid missing out.</p>
            </div>
          )}

          {/* FAIL */}
          {status === 'fail' && (
            <div className="flex items-center justify-center p-8 min-h-[400px]">
              <div className="text-center w-full max-w-md acrylic-purple rounded-3xl border-4 border-brand-purple p-8 shadow-[8px_8px_0_#B000FF]">
                <div className="text-brand-purple flex items-center justify-center flex-col mx-auto mb-6 w-24 h-24 rounded-full border-4 border-brand-purple bg-void">
                  <X size={64} strokeWidth={2} />
                </div>
                <h2 className="font-display text-3xl font-bold text-white mb-3 uppercase tracking-wider drop-shadow-[3px_3px_0_#B000FF]">MINT FAILED</h2>
                <p className="font-body text-base text-text-primary mb-8 bg-void p-4 rounded-xl">Not enough correct answers. You need 3/5 to pass.</p>
                <button
                  onClick={() => setStatus('quiz')}
                  className="px-8 py-4 font-display font-bold text-sm tracking-widest text-black bg-brand-lime border-2 border-black hover:bg-white transition-all duration-300 w-full rounded-xl shadow-[4px_4px_0_#B000FF] hover:-translate-y-1"
                >
                  TRY AGAIN →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
