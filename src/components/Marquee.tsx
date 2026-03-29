import React from 'react';

export default function Marquee() {
  const track = (
    <div className="flex shrink-0 animate-marquee items-center justify-around min-w-full">
      {[...Array(10)].map((_, i) => (
        <span key={i} className="mx-4 flex items-center tracking-widest">
          DESIGNATHON '24 <span className="mx-4 text-brand-purple">◈</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative flex overflow-x-hidden bg-brand-lime text-void font-label text-xl sm:text-2xl py-4 border-y-4 border-brand-purple z-20 w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] shadow-[0_0_30px_rgba(176,0,255,0.2)]">
      {track}
      {track}
    </div>
  );
}
