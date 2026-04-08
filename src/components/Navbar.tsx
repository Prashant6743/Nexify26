'use client';

import Link from 'next/link';
import { useState, useEffect, useRef, useCallback } from 'react';

const NAV_LINKS = [
  { href: '/', label: 'HOME', accent: 'lime' },
  { href: '/events', label: 'ROADMAP', accent: 'purple' },
  { href: '/contact', label: 'CONTACT', accent: 'lime' },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const close = useCallback(() => setMenuOpen(false), []);
  const toggle = useCallback(() => setMenuOpen((p) => !p), []);

  /* Close on outside click */
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen, close]);

  /* Close on desktop resize */
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) close(); };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, [close]);

  /* Close on Escape key */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [close]);

  /* Scroll shadow */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      {/* ── Backdrop overlay (mobile only) ── */}
      <div
        aria-hidden="true"
        onClick={close}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9998,
          background: 'rgba(0,0,0,0.60)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 0.35s ease',
        }}
        className="md:hidden"
      />

      <nav
        ref={navRef}
        id="main-navbar"
        aria-label="Main navigation"
        style={{
          position: 'sticky',
          top: '1rem',
          zIndex: 9999,
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
          boxShadow: scrolled
            ? '0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(192,255,0,0.10)'
            : '0 4px 24px rgba(0,0,0,0.4)',
        }}
        className={`w-full max-w-6xl mx-auto rounded-2xl border shadow-xl mt-4 px-2 ${
          menuOpen ? 'border-[#C0FF00]/20' : 'border-white/10'
        }`}
      >
        {/* ── Acrylic glass background ── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: 'rgba(8,8,14,0.82)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            zIndex: -1,
          }}
        />

        {/* ── Main bar ── */}
        <div className="px-4 sm:px-6 md:px-8 h-20 md:h-24 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" onClick={close} className="flex items-center gap-3 group" aria-label="Nexify home">
            <div
              className="relative w-12 h-12 md:w-14 md:h-14 border-[3px] border-brand-lime bg-void flex items-center justify-center rounded-xl"
              style={{
                transform: 'rotate(-12deg)',
                boxShadow: '4px 4px 0 #B000FF',
                transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s',
              }}
            >
              <span className="font-display text-brand-lime text-2xl md:text-3xl drop-shadow-[2px_2px_0_#B000FF]">N</span>
              <style>{`
                .group:hover > div { transform: rotate(360deg) !important; box-shadow: 5px 5px 0 #C0FF00 !important; }
              `}</style>
            </div>
            <span className="font-display text-sm md:text-base tracking-widest text-text-primary select-none">
              NEXIFY<span className="text-brand-lime">&apos;26</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div
            className="hidden md:flex font-display text-sm text-text-primary tracking-widest rounded-xl overflow-hidden"
            style={{
              background: 'rgba(8,8,14,0.7)',
              border: '2px solid rgba(176,0,255,0.35)',
              boxShadow: 'inset 0 0 20px rgba(176,0,255,0.1)',
            }}
          >
            {NAV_LINKS.map(({ href, label, accent }) => (
              <Link
                key={href}
                href={href}
                className="relative px-7 py-4 flex items-center gap-2 transition-all duration-200 group/link"
                style={{ borderRight: '1px solid rgba(255,255,255,0.07)' }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: accent === 'lime' ? '#C0FF00' : '#B000FF',
                    opacity: 0.45,
                    flexShrink: 0,
                  }}
                />
                <span
                  className="transition-colors duration-200"
                  style={{ '--hover-color': accent === 'lime' ? '#C0FF00' : '#CF6FFF' } as React.CSSProperties}
                >
                  {label}
                </span>
                {/* Animated underline accent */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '20%',
                    right: '20%',
                    height: 2,
                    borderRadius: 2,
                    background: accent === 'lime' ? '#C0FF00' : '#B000FF',
                    transform: 'scaleX(0)',
                    transformOrigin: 'center',
                    transition: 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                  className="group-hover/link:!scale-x-100"
                />
                <style>{`
                  a[href="${href}"] .link-label { transition: color 0.2s; }
                  a[href="${href}"]:hover .link-label { color: ${accent === 'lime' ? '#C0FF00' : '#CF6FFF'}; }
                `}</style>
              </Link>
            ))}
          </div>

          {/* ── Hamburger button (mobile only) ── */}
          <button
            id="hamburger-btn"
            type="button"
            onClick={toggle}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="md:hidden flex flex-col items-center justify-center rounded-xl transition-all duration-250"
            style={{
              width: 46,
              height: 46,
              background: menuOpen ? 'rgba(192,255,0,0.10)' : 'rgba(255,255,255,0.05)',
              border: menuOpen
                ? '1.5px solid rgba(192,255,0,0.35)'
                : '1.5px solid rgba(255,255,255,0.14)',
              cursor: 'pointer',
              padding: 0,
              gap: 5,
              flexShrink: 0,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{
                  display: 'block',
                  width: 20,
                  height: 2,
                  background: menuOpen ? '#C0FF00' : '#e4e4e7',
                  borderRadius: 2,
                  transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease, background 0.25s',
                  transform:
                    i === 0 && menuOpen ? 'translateY(7px) rotate(45deg)' :
                    i === 2 && menuOpen ? 'translateY(-7px) rotate(-45deg)' :
                    'none',
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>

        {/* ── Mobile dropdown drawer ── */}
        <div
          id="mobile-menu"
          role="navigation"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          style={{
            overflow: 'hidden',
            maxHeight: menuOpen ? '320px' : '0px',
            opacity: menuOpen ? 1 : 0,
            transition: 'max-height 0.42s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease',
          }}
          className="md:hidden"
        >
          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.08)',
              padding: '10px 12px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            {NAV_LINKS.map(({ href, label, accent }, idx) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                style={{
                  fontFamily: 'var(--font-bungee, sans-serif)',
                  letterSpacing: '0.14em',
                  fontSize: 13,
                  color: '#F4F4F5',
                  textDecoration: 'none',
                  padding: '14px 16px',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: '1px solid transparent',
                  transition: 'background 0.2s, color 0.2s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1), border-color 0.2s, opacity 0.3s',
                  transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms',
                  transform: menuOpen ? 'translateX(0)' : 'translateX(-12px)',
                  opacity: menuOpen ? 1 : 0,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = accent === 'lime' ? 'rgba(192,255,0,0.07)' : 'rgba(176,0,255,0.08)';
                  el.style.borderColor = accent === 'lime' ? 'rgba(192,255,0,0.18)' : 'rgba(176,0,255,0.22)';
                  el.style.color = accent === 'lime' ? '#C0FF00' : '#CF6FFF';
                  el.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.background = 'transparent';
                  el.style.borderColor = 'transparent';
                  el.style.color = '#F4F4F5';
                  el.style.transform = 'translateX(0)';
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: accent === 'lime' ? '#C0FF00' : '#B000FF',
                      flexShrink: 0,
                      opacity: 0.6,
                    }}
                  />
                  {label}
                </span>
                <span style={{ opacity: 0.3, fontSize: 14 }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}