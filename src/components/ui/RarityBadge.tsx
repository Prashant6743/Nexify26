import React from 'react';

export default function RarityBadge({ rarity }: { rarity: 'LEGENDARY' | 'EPIC' | 'RARE' }) {
  const styles = {
    LEGENDARY: "text-brand-lime bg-brand-purple/20 border-brand-purple",
    EPIC: "text-brand-purple bg-brand-lime/20 border-brand-lime",
    RARE: "text-white bg-grid-line border-white/20"
  };

  return (
    <span className={`font-display text-[10px] px-2 py-1 border-2 flex items-center gap-2 uppercase tracking-widest ${styles[rarity]}`}>
      {rarity}
    </span>
  );
}
