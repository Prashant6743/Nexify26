"use client";
import React from 'react';
import Image from 'next/image';

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* Space decorations */}
      <div
        className="absolute right-[-80px] top-10 w-[350px] h-[350px] md:w-[500px] md:h-[500px] pointer-events-none opacity-15 hidden lg:block"
        style={{ animation: 'float 14s ease-in-out infinite' }}
      >
        <Image src="/planet-purple.png" alt="" fill className="object-contain drop-shadow-[0_0_80px_rgba(176,0,255,0.3)]" />
      </div>

      <div
        className="absolute left-[-30px] bottom-[20%] w-40 h-40 pointer-events-none opacity-25 hidden lg:block"
        style={{ animation: 'float 10s ease-in-out infinite 3s' }}
      >
        <Image src="/asteroid.png" alt="" fill className="object-contain rotate-20 drop-shadow-[0_0_20px_rgba(192,255,0,0.2)]" />
      </div>

      <div
        className="absolute right-20 bottom-[5%] w-20 h-20 pointer-events-none opacity-20 hidden lg:block"
        style={{ animation: 'float 13s ease-in-out infinite 6s' }}
      >
        <Image src="/asteroid.png" alt="" fill className="object-contain -rotate-30" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-20 pb-28 max-w-3xl">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20 relative">
          <div
            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full"
            style={{
              background: 'rgba(192,255,0,0.05)',
              border: '1px solid rgba(192,255,0,0.2)',
            }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse shadow-[0_0_6px_#C0FF00]" />
            <span className="font-body text-brand-lime text-[11px] uppercase tracking-[0.25em]">
              We&apos;re here to help
            </span>
          </div>

          {/* Floating small planet near title */}
          <div
            className="absolute right-[5%] top-0 w-20 h-20 pointer-events-none opacity-30 hidden md:block"
            style={{ animation: 'float 8s ease-in-out infinite 1s' }}
          >
            <Image src="/planet-purple.png" alt="" fill className="object-contain" />
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl uppercase leading-[0.9] mb-6 relative">
            <span className="text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.08)]">GET IN</span>
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #C0FF00 0%, #B000FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 30px rgba(176,0,255,0.4))',
              }}
            >
              TOUCH
              <svg
                className="absolute -bottom-2 left-0 w-full h-3"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M2 8 C50 2, 150 2, 198 8" stroke="url(#grad)" strokeWidth="3" strokeLinecap="round" />
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#C0FF00" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#B000FF" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          <p className="font-body text-text-dim max-w-md mx-auto text-sm sm:text-base leading-relaxed">
            Got questions about Nexify&apos;26? Reach out through any of our channels — we&apos;re happy to help.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="relative flex flex-col gap-5">

          {/* Asteroid decoration near cards */}
          <div
            className="absolute -left-16 top-1/3 w-14 h-14 pointer-events-none hidden xl:block"
            style={{ animation: 'float 9s ease-in-out infinite 2s' }}
          >
            <Image src="/asteroid.png" alt="" fill className="object-contain opacity-30 rotate-45" />
          </div>

          <SpaceContactCard
            href="https://chat.whatsapp.com/CPjDgtgFlK1Aex7A0fPkdR?mode=gi_t"
            target="_blank"
            color="#25D366"
            label="WhatsApp Group"
            sublabel="Join for live updates & discussions"
            icon={
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            }
          />

          <SpaceContactCard
            href="mailto:altrixclub@altaschool.tech"
            color="#C0FF00"
            label="Email Us"
            sublabel="altrixclub@altaschool.tech"
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
          />

          <SpaceContactCard
            href="https://wa.me/916299109213"
            target="_blank"
            color="#B000FF"
            label="Call / WhatsApp"
            sublabel="+91 62991 09213"
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            }
          />

          {/* Organizer credit */}
          <div className="mt-6 pt-6 border-t border-white/5 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              {["ZENITH", "GDG RANCHI", "ALTRIX"].map((name, i) => (
                <React.Fragment key={name}>
                  {i > 0 && <span className="text-white/10 text-xs">·</span>}
                  <span className="font-body text-[10px] text-white/25 uppercase tracking-[0.2em]">{name}</span>
                </React.Fragment>
              ))}
            </div>
            {/* Floating mini asteroid */}
            <div
              className="relative w-16 h-16 mx-auto mt-2 opacity-20"
              style={{ animation: 'float 10s ease-in-out infinite' }}
            >
              <Image src="/planet-purple.png" alt="" fill className="object-contain" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Reusable space-themed contact card ── */
function SpaceContactCard({
  href, target, color, label, sublabel, icon,
}: {
  href: string;
  target?: string;
  color: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl p-5 flex items-center gap-5"
      style={{
        background: hovered ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
        border: hovered ? `1px solid ${color}40` : '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(16px)',
        transition: 'background 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        textDecoration: 'none',
        cursor: 'pointer',
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          color,
          background: hovered ? `${color}18` : `${color}0d`,
          border: hovered ? `1px solid ${color}35` : `1px solid ${color}18`,
          transition: 'background 0.25s ease, border-color 0.25s ease',
        }}
      >
        {icon}
      </div>

      {/* Text */}
      <div className="flex flex-col flex-1 min-w-0">
        <span
          className="font-display text-xs tracking-widest uppercase"
          style={{ color: hovered ? color : `${color}cc` , transition: 'color 0.25s ease' }}
        >
          {label}
        </span>
        <span
          className="font-body text-sm mt-0.5 truncate"
          style={{ color: hovered ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.30)', transition: 'color 0.25s ease' }}
        >
          {sublabel}
        </span>
      </div>

      {/* Arrow */}
      <svg
        className="w-4 h-4 flex-shrink-0"
        style={{
          color: hovered ? color : 'rgba(255,255,255,0.20)',
          transform: hovered ? 'translateX(3px)' : 'translateX(0)',
          transition: 'color 0.25s ease, transform 0.25s ease',
        }}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 18l6-6-6-6" />
      </svg>
    </a>
  );
}
