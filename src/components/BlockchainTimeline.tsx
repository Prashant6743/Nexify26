import React from 'react';

const blocks = [
  { id: "001", title: "Idea Submission", time: "28 MAR - 10 APR", status: "PENDING" },
  { id: "002", title: "QnA & Guidance", time: "12 APR", status: "PENDING" },
  { id: "003", title: "Registration Ends", time: "10 APR", status: "PENDING" },
  { id: "004", title: "Shortlisting Results", time: "11 APR", status: "PENDING" },
  { id: "005", title: "Offline Round Begins", time: "16 & 17 APR", status: "IMMINENT", active: true },
];

export default function BlockchainTimeline() {
  return (
    <div className="w-full max-w-5xl mx-auto font-body text-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {blocks.map((block) => (
        <div key={block.id} className={`p-8 border-4 relative overflow-hidden group transition-transform duration-300 bg-void hover:-translate-y-2 hover:translate-x-2 ${block.active ? 'border-brand-lime shadow-[8px_8px_0_#B000FF] hover:shadow-[0_0_0_#B000FF]' : 'border-grid-line shadow-[4px_4px_0_#1A1A1A] hover:shadow-[0_0_0_#1A1A1A]'}`}>
          <div className="absolute inset-0 bg-dots opacity-10 pointer-events-none" />
          <div className="relative z-10 flex flex-col h-full">
            <span className={`font-display text-xl mb-4 ${block.active ? 'text-brand-lime' : 'text-text-dim'}`}>{block.time}</span>
            <h4 className="font-display text-white mb-6 uppercase tracking-wide leading-tight">{block.title}</h4>
            <p className="font-body text-text-dim text-xs mt-auto">STATUS: <span className={block.active ? 'text-brand-purple font-bold' : 'text-text-primary'}>[{block.status}]</span></p>
          </div>
        </div>
      ))}
    </div>
  );
}
