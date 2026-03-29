import React from 'react';
import RarityBadge from './RarityBadge';
import { LucideIcon } from 'lucide-react';

export default function NFTCard({ track, rarity, description, children, icon: Icon }: {
  track: string;
  rarity: 'LEGENDARY' | 'EPIC' | 'RARE';
  description: string;
  children?: React.ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="group relative w-full bg-void border-x-4 border-y-4 p-8 hover:-translate-y-2 hover:translate-x-2 transition-transform duration-300 flex flex-col h-full shadow-[8px_8px_0_#1A1A1A] hover:shadow-[0_0_0_#1A1A1A] border-brand-lime">
      <div className="relative z-10 font-display text-xs text-white mb-6 flex justify-between items-center bg-grid-line px-3 py-2 border-2 border-brand-purple">
        <span>NEXIFY.TRACK</span>
        <RarityBadge rarity={rarity} />
      </div>
      
      <div className="relative z-10 w-full h-48 bg-brand-purple/5 border-4 border-brand-purple flex items-center justify-center mb-8 overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
        {Icon ? (
          <Icon className="w-20 h-20 text-brand-lime drop-shadow-[3px_3px_0_#B000FF]" strokeWidth={1.5} />
        ) : (
          <div className="text-brand-purple tracking-[0.5em] font-display text-4xl">?</div>
        )}
      </div>

      <div className="relative z-10 flex-grow flex flex-col">
        <h3 className="font-display text-3xl md:text-4xl text-brand-lime mb-4 uppercase drop-shadow-[2px_2px_0_#1A1A1A]">{track}</h3>
        <p className="font-body text-sm md:text-base text-text-dim mb-8 flex-grow leading-relaxed">{description}</p>
        
        {children && (
          <div className="border-t-2 border-dashed border-grid-line pt-6 mt-auto">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
