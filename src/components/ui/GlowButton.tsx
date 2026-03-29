import React from 'react';

export default function GlowButton({ children, onClick, className = "", disabled = false }: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative group px-8 py-3 font-display font-bold text-sm sm:text-base tracking-widest bg-brand-purple text-white transition-all duration-300 transform-gpu ${
        disabled ? 'opacity-50 cursor-not-allowed bg-grid-line shadow-none' : 'hover:-translate-y-1 hover:translate-x-1 hover:shadow-[-5px_5px_0_#C0FF00] cursor-pointer shadow-[-2px_2px_0_#C0FF00]'
      } ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}
