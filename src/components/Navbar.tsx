import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-4 z-50 w-full max-w-5xl mx-auto rounded-2xl acrylic border border-white/10 shadow-xl mt-4 px-2">
      <div className="px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 border-4 border-brand-lime bg-void transform -rotate-12 group-hover:rotate-[360deg] transition-all duration-700 shadow-[4px_4px_0_#B000FF] flex items-center justify-center acrylic-lime rounded-lg">
            <span className="font-display text-brand-lime text-2xl drop-shadow-[2px_2px_0_#B000FF]">N</span>
          </div>
        </Link>
        <div className="hidden md:flex gap-8 font-display text-sm text-text-primary tracking-widest bg-void/60 backdrop-blur px-8 py-3 rounded-xl border-2 border-brand-purple shadow-[inset_0_0_15px_rgba(176,0,255,0.2)]">
          <Link href="/" className="hover:text-brand-lime hover:-translate-y-1 transition-all">HOME</Link>
          <Link href="/events" className="hover:text-brand-purple hover:-translate-y-1 transition-all">ROADMAP</Link>
          <Link href="/contact" className="hover:text-brand-lime hover:-translate-y-1 transition-all">FAQ</Link>
        </div>
      </div>
    </nav>
  );
}
