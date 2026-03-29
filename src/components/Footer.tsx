export default function Footer() {
  return (
    <footer className="w-full bg-void py-12 relative z-10 border-t-4 border-brand-purple mt-20 text-text-dim font-body text-xs">
      <div className="container mx-auto px-6 flex flex-col items-center justify-center gap-6">
        <div className="flex gap-4 font-display text-brand-lime text-base tracking-widest mb-6 border-b-2 border-grid-line pb-6 w-full max-w-lg justify-center">
          <a href="#" className="hover:text-white transition-colors duration-300">TWITTER</a>
          <span className="text-white">x</span>
          <a href="#" className="hover:text-white transition-colors duration-300">DISCORD</a>
          <span className="text-white">x</span>
          <a href="#" className="hover:text-white transition-colors duration-300">GITHUB</a>
        </div>
        <div className="text-center leading-relaxed">
          <p>NEXIFY'26 · ANTIGRAVITY BUILD TEAM</p>
          <p className="mb-4">0x4E455849465926 · 27.03.2026</p>
          <p className="text-brand-purple drop-shadow-[1px_1px_0_#1A1A1A]">Copyright © 2026 Nexify. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
