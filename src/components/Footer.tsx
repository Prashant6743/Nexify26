import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="w-full relative z-10 mt-20 font-body text-xs overflow-hidden">

      {/* Top cosmic divider */}
      <div className="relative w-full h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-purple/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-lime/20 to-transparent blur-sm" />
      </div>

      {/* Floating planet in footer */}
      <div className="absolute bottom-0 right-[-60px] w-48 h-48 pointer-events-none opacity-10">
        <Image src="/planet-purple.png" alt="" fill className="object-contain" />
      </div>

      {/* Small asteroid in footer */}
      <div
        className="absolute top-4 left-10 w-10 h-10 pointer-events-none opacity-15"
        style={{ animation: 'float 12s ease-in-out infinite 3s' }}
      >
        <Image src="/asteroid.png" alt="" fill className="object-contain rotate-45" />
      </div>

      <div
        className="py-12 relative"
        style={{
          background: 'rgba(2, 2, 10, 0.8)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="container mx-auto px-6 flex flex-col items-center justify-center gap-8">

          {/* Logo + tagline */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: 'radial-gradient(circle, rgba(192,255,0,0.15) 0%, transparent 70%)',
                  border: '1px solid rgba(192,255,0,0.2)',
                }}
              >
                <span className="font-display text-brand-lime text-sm">N</span>
              </div>
              <span className="font-display text-sm tracking-widest text-white">
                NEXIFY<span className="text-brand-purple">'26</span>
              </span>
            </div>
            <p className="font-body text-text-dim text-[10px] uppercase tracking-[0.3em]">
              Launch Into The Future
            </p>
          </div>

          {/* Social / contact links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 font-display text-xs tracking-widest justify-center">
            {[
              { href: 'https://linktr.ee/altrixclub', label: 'LINKTREE', target: '_blank' },
              { href: 'https://chat.whatsapp.com/CPjDgtgFlK1Aex7A0fPkdR?mode=gi_t', label: 'WHATSAPP', target: '_blank' },
              { href: 'mailto:altrixclub@altaschool.tech', label: 'EMAIL' },
            ].map((link, i) => (
              <a
                key={i}
                href={link.href}
                target={link.target}
                rel={link.target ? 'noopener noreferrer' : undefined}
                className="relative text-text-dim transition-all duration-300 hover:text-brand-lime group"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-lime group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Info */}
          <div className="text-center leading-relaxed space-y-1 text-text-dim">
            <p>
              <span className="text-white/60">NEXIFY&apos;26</span>
              {' · '}
              <span style={{ color: 'rgba(176,0,255,0.7)' }}>TEAM ALTRIX</span>
            </p>
            <p className="text-white/30 text-[10px]">altrixclub@altaschool.tech · +91 62991 09213</p>
            <p
              className="text-[10px] mt-3"
              style={{
                background: 'linear-gradient(135deg, #C0FF00, #B000FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Copyright © 2026 Nexify. All Rights Reserved. Built by Altrix.
            </p>
          </div>

          {/* Cosmic star row */}
          <div className="flex items-center gap-3 opacity-30">
            {['✦', '·', '✦', '·', '✦', '·', '✦'].map((s, i) => (
              <span
                key={i}
                className="text-brand-lime text-xs"
                style={{ animationDelay: `${i * 0.3}s`, opacity: s === '·' ? 0.3 : 1 }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
