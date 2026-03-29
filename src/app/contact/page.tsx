"use client";
import React, { useState } from 'react';
import GlowButton from '@/components/ui/GlowButton';
import { Send } from 'lucide-react';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate network request
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-6 py-20 flex flex-col items-center">
      <div className="flex flex-col items-center text-center mb-16 relative">
        <h1 className="font-display text-5xl md:text-7xl text-brand-purple tracking-widest uppercase mb-6 drop-shadow-[5px_5px_0_#C0FF00]">
          THE SIGNAL
        </h1>
        <p className="font-body text-text-dim max-w-2xl mx-auto uppercase tracking-widest text-sm sm:text-base leading-relaxed">
          Broadcast a message to the chain organizers.
        </p>
      </div>

      <div className="w-full max-w-2xl border-4 border-brand-purple bg-void relative overflow-hidden shadow-[12px_12px_0_#C0FF00]">
        <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none mix-blend-overlay" />
        
        {/* Terminal Header */}
        <div className="flex items-center p-6 border-b-4 border-brand-purple bg-brand-lime text-void relative z-10">
          <span className="font-display tracking-widest text-xl uppercase">◈ SEND TRANSACTION</span>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-8 md:p-12 flex flex-col gap-10 relative z-10 font-body">
          <div className="flex flex-col gap-3">
            <label htmlFor="name" className="font-display text-sm text-brand-purple tracking-widest uppercase">FROM (Name):</label>
            <input 
              id="name"
              type="text" 
              required
              className="w-full bg-void border-2 border-grid-line px-4 py-3 text-text-primary focus:outline-none focus:border-brand-lime transition-all font-body text-lg"
              placeholder="0xUSER_NAME"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label htmlFor="email" className="font-display text-sm text-brand-purple tracking-widest uppercase">TO (Wallet / Email):</label>
            <input 
              id="email"
              type="email" 
              required
              className="w-full bg-void border-2 border-grid-line px-4 py-3 text-text-primary focus:outline-none focus:border-brand-lime transition-all font-body text-lg"
              placeholder="user@network.eth"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label htmlFor="message" className="font-display text-sm text-brand-purple tracking-widest uppercase">PAYLOAD (Message):</label>
            <textarea 
              id="message"
              required
              rows={5}
              className="w-full bg-void border-2 border-grid-line px-4 py-3 text-text-primary focus:outline-none focus:border-brand-lime transition-all font-body resize-y text-lg"
              placeholder="Enter message payload..."
            />
          </div>

          <div className="pt-8 border-t-2 border-dashed border-grid-line flex items-center justify-between flex-wrap gap-4">
            <div className="font-display text-sm text-text-dim tracking-widest">
              STATUS: <span className={status === 'idle' ? 'text-text-dim' : 'text-brand-lime'}>{status === 'idle' ? '[ AWAITING INPUT ]' : status === 'sending' ? '[ BROADCASTING... ]' : '[ CONFIRMED ]'}</span>
            </div>
            
            <GlowButton disabled={status !== 'idle'} className="flex items-center gap-3">
              {status === 'sending' ? (
                <>
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  BROADCASTING...
                </>
              ) : status === 'sent' ? (
                'TRANSACTION SENT'
              ) : (
                <span className="flex items-center gap-2">
                  <Send size={16} /> BROADCAST MESSAGE
                </span>
              )}
            </GlowButton>
          </div>
        </form>
      </div>

      <div className="mt-20 text-center font-display text-sm text-text-dim tracking-widest space-y-4">
        <p>DIRECT SIGNAL: <span className="text-brand-lime">xyz@gmail.com</span></p>
        <p>TEAM ZENITH · GDG RANCHI · ALTRIX</p>
      </div>
    </div>
  );
}
