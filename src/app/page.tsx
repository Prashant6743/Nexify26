"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import DualityModal from '@/components/DualityModal';
import Marquee from '@/components/Marquee';
import { useDualityTask } from '@/lib/useDualityTask';

export default function Home() {
  const { taskCompleted, markCompleted, isMounted } = useDualityTask();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col items-center w-full overflow-x-hidden">

      {/* ── Hero Section ── */}
      <section className="container mx-auto px-6 pt-16 pb-28 flex flex-col items-center text-center relative mt-8 z-10 w-full">


        {/* Pixel Statue – top right, mask-blended */}
        <div
          className="absolute right-[-60px] top-[-40px] w-[320px] h-[320px] md:w-[500px] md:h-[500px] pointer-events-none z-0"
          style={{
            animation: 'float 10s ease-in-out infinite',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 70% at 50% 45%, black 28%, rgba(0,0,0,0.8) 46%, rgba(0,0,0,0.35) 62%, transparent 78%)',
            maskImage:
              'radial-gradient(ellipse 68% 70% at 50% 45%, black 28%, rgba(0,0,0,0.8) 46%, rgba(0,0,0,0.35) 62%, transparent 78%)',
          }}
        >
          <Image
            src="/pixel-statue.png"
            alt="Pixel Statue"
            fill
            className="object-contain"
            style={{
              filter: 'drop-shadow(0 0 24px rgba(192,255,0,0.55)) drop-shadow(0 0 50px rgba(176,0,255,0.35)) brightness(1.06)',
            }}
            priority
          />
        </div>

        {/* Asteroid – left floating */}
        <div
          className="absolute left-[-30px] top-[30%] w-[120px] h-[120px] md:w-[180px] md:h-[180px] pointer-events-none z-0 hidden md:block"
          style={{
            animation: 'float 8s ease-in-out infinite 2s',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 75%)',
            maskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 75%)',
          }}
        >
          <Image
            src="/asteroid.png"
            alt="Asteroid"
            fill
            className="object-contain rotate-12"
            style={{ filter: 'drop-shadow(0 0 20px rgba(176,0,255,0.6)) brightness(1.05)' }}
          />
        </div>

        {/* Small asteroid – lower */}
        <div
          className="absolute right-[15%] bottom-10 w-[60px] h-[60px] md:w-[100px] md:h-[100px] pointer-events-none z-0"
          style={{
            animation: 'float 12s ease-in-out infinite 4s',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 75%)',
            maskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 75%)',
          }}
        >
          <Image
            src="/asteroid.png"
            alt="Asteroid Small"
            fill
            className="object-contain opacity-60 -rotate-30"
          />
        </div>

        {/* Date badge */}
        <div
          className="font-body text-brand-lime tracking-[0.25em] mb-6 text-xs sm:text-sm font-bold px-5 py-2 rounded-full relative z-10"
          style={{
            background: 'rgba(192,255,0,0.06)',
            border: '1px solid rgba(192,255,0,0.25)',
            boxShadow: '0 0 20px rgba(192,255,0,0.1)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse inline-block mr-2 shadow-[0_0_6px_#C0FF00]" />
          17 &amp; 18 APR 2026 · SUSHANT UNIVERSITY, GURGAON
        </div>

        {/* Main heading */}
        <h1 className="font-display relative z-10 uppercase leading-[0.85] mb-6">
          <span
            className="block text-7xl sm:text-8xl md:text-[9rem] lg:text-[11rem]"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #e0d0ff 50%, #C0FF00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 40px rgba(192,255,0,0.3))',
            }}
          >
            NEXIFY
          </span>
          <span
            className="block text-8xl sm:text-9xl md:text-[10rem] lg:text-[12rem]"
            style={{
              background: 'linear-gradient(135deg, #B000FF 0%, #ff6bff 50%, #B000FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 60px rgba(176,0,255,0.6))',
            }}
          >
            '26
          </span>
        </h1>

        {/* Tagline */}
        <p
          className="font-display text-text-primary text-base sm:text-xl tracking-[0.3em] mb-12 uppercase relative z-20 px-6 py-3 rounded-full"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
          }}
        >
          LAUNCH. BUILD. CONQUER THE COSMOS.
        </p>

        {/* Stats card */}
        <div
          className="relative z-20 flex items-center gap-10 md:gap-20 px-12 py-6 rounded-3xl"
          style={{
            background: 'rgba(4, 4, 26, 0.7)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(176,0,255,0.25)',
            boxShadow: '0 0 60px rgba(176,0,255,0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          <div className="flex flex-col items-center gap-1">
            <span
              className="font-display text-4xl md:text-6xl"
              style={{
                background: 'linear-gradient(135deg, #ffffff, #C0FF00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              24
            </span>
            <span className="font-body text-xs text-text-dim tracking-[0.2em] uppercase">HOURS</span>
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-brand-purple/50 to-transparent" />
          <div className="flex flex-col items-center gap-1">
            <span
              className="font-display text-4xl md:text-6xl"
              style={{
                background: 'linear-gradient(135deg, #B000FF, #ff6bff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              50K
            </span>
            <span className="font-body text-xs text-text-dim tracking-[0.2em] uppercase">PRIZEPOOL</span>
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-brand-lime/30 to-transparent" />
          <div className="flex flex-col items-center gap-1">
            <span
              className="font-display text-4xl md:text-6xl"
              style={{
                background: 'linear-gradient(135deg, #00e5ff, #ffffff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              ∞
            </span>
            <span className="font-body text-xs text-text-dim tracking-[0.2em] uppercase">OPPORTUNITIES</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-10 z-20 relative">
          <a
            href="https://unstop.com/hackathons/nexify26-school-of-engineering-and-technology-sushant-university-gurgaon-1666023"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl font-display text-sm tracking-widest transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            style={{
              background: 'linear-gradient(135deg, #B000FF 0%, #7700cc 100%)',
              boxShadow: '0 0 40px rgba(176,0,255,0.4), 0 4px 20px rgba(0,0,0,0.3)',
              color: '#ffffff',
            }}
          >
            <span className="text-lg">🚀</span>
            REGISTER FOR FREE
          </a>
          <a
            href="/events"
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl font-display text-sm tracking-widest transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            style={{
              background: 'rgba(192,255,0,0.06)',
              border: '1px solid rgba(192,255,0,0.3)',
              color: '#C0FF00',
              boxShadow: '0 0 20px rgba(192,255,0,0.1)',
            }}
          >
            <span>🗺️</span>
            VIEW ROADMAP
          </a>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="w-full relative z-20 my-8">
        <Marquee />
      </div>

      {/* ── About Section ── */}
      <section className="container mx-auto px-6 py-24 flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16 max-w-6xl justify-center text-center md:text-left z-10 w-full relative">

        {/* Orbiting planet decoration */}
        <div className="absolute right-10 top-0 w-48 h-48 pointer-events-none opacity-20 hidden lg:block">
          <Image src="/planet-purple.png" alt="" fill className="object-contain animate-spin-slow" />
        </div>

        {/* Icon block */}
        <div
          className="flex-shrink-0 w-32 h-32 md:w-48 md:h-48 rounded-full relative flex items-center justify-center"
          style={{
            background: 'radial-gradient(circle, rgba(176,0,255,0.15) 0%, transparent 70%)',
            border: '2px solid rgba(176,0,255,0.3)',
            boxShadow: '0 0 60px rgba(176,0,255,0.2)',
            animation: 'float 8s ease-in-out infinite',
          }}
        >
          <span className="font-display text-6xl md:text-8xl text-brand-lime drop-shadow-[0_0_20px_rgba(192,255,0,0.6)]">?</span>
          {/* Orbiting asteroid */}
          <div className="absolute inset-0 animate-spin-slow">
            <div
              className="absolute -top-3 left-1/2 w-6 h-6"
              style={{
                WebkitMaskImage: 'radial-gradient(circle 40% at 50% 50%, black 35%, transparent 70%)',
                maskImage: 'radial-gradient(circle 40% at 50% 50%, black 35%, transparent 70%)',
              }}
            >
              <Image src="/asteroid.png" alt="" fill className="object-contain" />
            </div>
          </div>
        </div>

        {/* Text */}
        <div
          className="relative z-10 p-8 md:p-12 rounded-3xl flex-1"
          style={{
            background: 'rgba(4,4,26,0.5)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(176,0,255,0.15)',
            boxShadow: '0 0 40px rgba(176,0,255,0.08)',
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/50 to-transparent rounded-t-3xl" />
          <h2 className="font-display text-2xl md:text-4xl mb-6 uppercase text-white tracking-wide">
            WHAT IS <span className="text-gradient-lime-purple">NEXIFY'26?</span>
          </h2>
          <p className="font-body text-text-dim text-base md:text-lg leading-relaxed max-w-2xl">
            A flagship national-level hackathon organized by{' '}
            <span className="text-white font-bold">ALTA School of Technology</span> in association with{' '}
            <span className="text-brand-lime font-bold">Sushant University, Gurgaon</span>. Powered by{' '}
            <span className="text-brand-purple font-bold">Zenith</span>, in collaboration with{' '}
            <span className="text-white font-bold">GDG Ranchi</span> &amp;{' '}
            <span className="text-brand-lime font-bold">Altrix Club</span>.
            <br /><br />
            A 24-hour cosmic innovation platform where participants transform ideas into market-ready products under expert mentorship — launching from Earth, landing in the future.
          </p>
        </div>
      </section>

      {/* ── Prize Pool Section ── */}
      <section className="container mx-auto px-6 py-24 flex flex-col items-center w-full z-10 relative">

        {/* Floating asteroids */}
        <div
          className="absolute left-0 top-0 w-36 h-36 md:w-52 md:h-52 pointer-events-none hidden lg:block"
          style={{
            animation: 'float 9s ease-in-out infinite 1s',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 75%)',
            maskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 75%)',
          }}
        >
          <Image src="/asteroid.png" alt="" fill className="object-contain opacity-50 rotate-45"
            style={{ filter: 'drop-shadow(0 0 16px rgba(176,0,255,0.5))' }} />
        </div>
        <div
          className="absolute right-5 bottom-0 w-24 h-24 pointer-events-none hidden lg:block"
          style={{
            animation: 'float 11s ease-in-out infinite 3s',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 75%)',
            maskImage: 'radial-gradient(ellipse 65% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 75%)',
          }}
        >
          <Image src="/asteroid.png" alt="" fill className="object-contain opacity-40 -rotate-20" />
        </div>

        {/* Pixel Coin – large right float */}
        <div
          className="absolute right-[-30px] top-1/2 -translate-y-1/2 w-[180px] h-[180px] md:w-[260px] md:h-[260px] pointer-events-none hidden lg:block"
          style={{
            animation: 'float 7s ease-in-out infinite 1.5s',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 35%, rgba(0,0,0,0.7) 55%, transparent 76%)',
            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 35%, rgba(0,0,0,0.7) 55%, transparent 76%)',
          }}
        >
          <Image
            src="/pixel-coin.png"
            alt="Pixel Coin"
            fill
            className="object-contain"
            style={{ filter: 'drop-shadow(0 0 14px rgba(192,255,0,0.35)) drop-shadow(0 0 28px rgba(192,255,0,0.15)) brightness(1.03)' }}
          />
        </div>

        {/* Pixel Coin – small left accent */}
        <div
          className="absolute left-8 bottom-12 w-[80px] h-[80px] pointer-events-none hidden md:block"
          style={{
            animation: 'spin-slow 10s linear infinite',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 35%, rgba(0,0,0,0.6) 58%, transparent 78%)',
            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 35%, rgba(0,0,0,0.6) 58%, transparent 78%)',
          }}
        >
          <Image
            src="/pixel-coin.png"
            alt=""
            fill
            className="object-contain opacity-60"
            style={{ filter: 'drop-shadow(0 0 8px rgba(192,255,0,0.25))' }}
          />
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-lime/50" />
          <span className="font-body text-brand-lime text-xs uppercase tracking-[0.3em]">Prize Breakdown</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-lime/50" />
        </div>
        <h2 className="font-display text-3xl md:text-5xl text-white uppercase text-center mb-16">
          THE <span style={{ color: "#C0FF00" }}>PRIZE VAULT</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-5xl">
          {[
            { pos: '🏆', label: 'TITLE WINNER', amount: '₹20,000', color: '#C0FF00', glow: 'rgba(192,255,0,0.3)', border: 'rgba(192,255,0,0.3)' },
            { pos: '🥈', label: 'FIRST RUNNERS UP', amount: '₹15,000', color: '#B000FF', glow: 'rgba(176,0,255,0.4)', border: 'rgba(176,0,255,0.4)', featured: true },
            { pos: '🥉', label: 'SECOND RUNNERS UP', amount: '₹10,000', color: '#00e5ff', glow: 'rgba(0,229,255,0.25)', border: 'rgba(0,229,255,0.25)' },
          ].map((prize, i) => (
            <div
              key={i}
              className={`relative flex flex-col items-center text-center p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 ${prize.featured ? 'scale-105' : ''}`}
              style={{
                background: 'rgba(4,4,26,0.6)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${prize.border}`,
                boxShadow: `0 0 40px ${prize.glow}, inset 0 1px 0 rgba(255,255,255,0.05)`,
              }}
            >

              <span className="text-4xl mb-4">{prize.pos}</span>
              <span className="font-body text-text-dim text-xs uppercase tracking-widest mb-3">{prize.label}</span>
              <span
                className="font-display text-4xl md:text-5xl"
                style={{ color: prize.color, textShadow: `0 0 30px ${prize.color}` }}
              >
                {prize.amount}
              </span>
              <span className="font-body text-text-dim text-xs mt-3">+ Certificates &amp; Swag</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Registration Section ── */}
      <section className="container mx-auto px-6 py-24 flex flex-col items-center text-center z-10 w-full relative">

        {/* Big planet bg */}
        <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none opacity-10 hidden lg:block">
          <Image src="/planet-purple.png" alt="" fill className="object-contain" />
        </div>

        <div
          className="relative flex flex-col items-center gap-8 p-12 md:p-16 rounded-[3rem] w-full max-w-3xl overflow-hidden"
          style={{
            background: 'rgba(4,4,26,0.7)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(176,0,255,0.2)',
            boxShadow: '0 0 80px rgba(176,0,255,0.1)',
          }}
        >
          {/* Decorative rings */}
          <div className="absolute inset-0 rounded-[3rem] overflow-hidden pointer-events-none">
            <div
              className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-20"
              style={{ background: 'radial-gradient(circle, #B000FF 0%, transparent 70%)' }}
            />
            <div
              className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full opacity-15"
              style={{ background: 'radial-gradient(circle, #C0FF00 0%, transparent 70%)' }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="font-body text-brand-lime text-xs uppercase tracking-[0.3em]">
              ⚡ Limited Spots Available
            </div>
            <h2 className="font-display text-3xl md:text-5xl text-white uppercase tracking-wider">
              READY FOR <span className="text-gradient-space">LIFTOFF?</span>
            </h2>
            <div className="flex items-center gap-3">
              <span className="font-body text-text-dim text-sm">Registration Deadline:</span>
              <span className="font-display text-brand-lime text-2xl drop-shadow-[0_0_10px_rgba(192,255,0,0.5)]">
                APRIL 08<sup className="text-xs">TH</sup>
              </span>
            </div>
            <a
              href="https://unstop.com/hackathons/nexify26-school-of-engineering-and-technology-sushant-university-gurgaon-1666023"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-10 py-5 rounded-2xl font-display text-lg tracking-widest transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              style={{
                background: 'linear-gradient(135deg, #B000FF 0%, #7700cc 100%)',
                boxShadow: '0 0 50px rgba(176,0,255,0.5), 0 4px 30px rgba(0,0,0,0.3)',
                color: '#ffffff',
              }}
            >
              <span className="text-xl group-hover:animate-bounce">🚀</span>
              REGISTER FOR FREE
            </a>
          </div>
        </div>
      </section>

      {/* ── College / Organiser Logo ── */}
      <section className="w-full py-16 z-10 relative">
        <div className="container mx-auto px-6 flex flex-col items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-brand-purple/50" />
            <span className="font-body text-brand-purple text-xs uppercase tracking-[0.3em]">Presented By</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-brand-purple/50" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
            <div className="relative w-48 h-24 md:w-72 md:h-32 transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:drop-shadow-[0_0_24px_rgba(176,0,255,0.5)]">
              <Image src="/CLG/Alta.png" alt="Alta College" fill className="object-contain" sizes="(max-width:768px) 192px, 288px" priority />
            </div>
            <div className="flex flex-col items-center gap-1 opacity-20">
              <div className="w-px h-12 bg-white" />
              <span className="font-display text-white text-sm">×</span>
              <div className="w-px h-12 bg-white" />
            </div>
            <div className="relative w-48 h-24 md:w-72 md:h-32 transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:drop-shadow-[0_0_24px_rgba(192,255,0,0.5)]">
              <Image src="/CLG/SU.png" alt="SU College" fill className="object-contain" sizes="(max-width:768px) 192px, 288px" priority />
            </div>
          </div>
        </div>
      </section>

      {/* ── Sponsors Section ── */}
      <section className="w-full py-20 z-10 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(176,0,255,0.06) 0%, transparent 70%)',
          }}
        />
        <div className="container mx-auto px-6 flex flex-col items-center mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-lime/50" />
            <span className="font-body text-brand-lime text-xs uppercase tracking-[0.3em]">Backed By The Best</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-lime/50" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-white uppercase tracking-widest text-center">
            OUR <span >SPONSORS</span>
          </h2>
        </div>
        <div className="relative w-full">
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-void to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-void to-transparent pointer-events-none" />
          <div className="overflow-hidden">
            <div className="flex gap-8 w-max animate-sponsors-scroll hover:[animation-play-state:paused]">
              {[...Array(2)].map((_, setIdx) => (
                <div key={setIdx} className="flex gap-8 items-center py-4">
                  {[
                    { src: "/sponsors/codxpert.png", name: "CodXpert", glow: "rgba(26,79,184,0.4)" },
                    { src: "/sponsors/redbull.png", name: "Red Bull", glow: "rgba(204,0,0,0.4)" },
                    { src: "/sponsors/duality.png", name: "Duality", glow: "rgba(74,71,224,0.4)" },
                    { src: "/sponsors/mobbin.webp", name: "Mobbin", glow: "rgba(255,255,255,0.2)" },
                  ].map((sponsor, idx) => (
                    <div
                      key={`${setIdx}-${idx}`}
                      className="flex-shrink-0 group relative flex items-center justify-center rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300 cursor-pointer hover:-translate-y-2 px-10 py-5"
                      style={{
                        background: "rgba(255,255,255,0.95)",
                        boxShadow: `0 6px 24px rgba(0,0,0,0.35)`,
                        width: "280px", height: "130px",
                      }}
                    >
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{ boxShadow: `0 0 40px 6px ${sponsor.glow}` }}
                      />
                      <Image src={sponsor.src} alt={sponsor.name} width={220} height={100} className="object-contain w-full h-full" style={{ maxHeight: "100px" }} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Venue ── */}
      <section className="container mx-auto px-6 py-24 w-full z-10 flex flex-col items-center text-center">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-purple/50" />
          <span className="font-body text-brand-purple text-xs uppercase tracking-[0.3em]">Mission HQ</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-purple/50" />
        </div>
        <h2 className="font-display text-2xl md:text-3xl text-white mb-10 uppercase tracking-widest">
          HACKATHON <span className="text-brand-lime">VENUE</span>
        </h2>
        <div
          className="relative w-full max-w-4xl py-16 px-8 rounded-[3rem] overflow-hidden group"
          style={{
            background: 'rgba(4,4,26,0.6)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(192,255,0,0.2)',
            boxShadow: '0 0 60px rgba(192,255,0,0.07), inset 0 1px 0 rgba(255,255,255,0.04)',
          }}
        >
          {/* Floating planet inside venue card */}
          <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 w-48 h-48 pointer-events-none opacity-15">
            <Image src="/planet-purple.png" alt="" fill className="object-contain" />
          </div>
          <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-brand-lime animate-pulse shadow-[0_0_10px_#C0FF00]" />
          <div className="absolute bottom-4 left-4 w-3 h-3 rounded-full bg-brand-purple animate-pulse" />
          <h3 className="font-display text-3xl sm:text-4xl md:text-6xl text-white mb-4 uppercase tracking-wide drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            SUSHANT UNIVERSITY
          </h3>
          <p
            className="font-display text-lg md:text-2xl uppercase tracking-widest px-6 py-1.5 inline-block rounded-full"
            style={{ background: 'rgba(176,0,255,0.12)', color: '#B000FF', border: '1px solid rgba(176,0,255,0.2)' }}
          >
            GURGAON, HARYANA
          </p>
        </div>
      </section>

      {/* ── Memories Section ── */}
      <section className="py-20 flex flex-col items-center w-full z-10 overflow-hidden relative">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-lime/50" />
          <span className="font-body text-brand-lime text-xs uppercase tracking-[0.3em]">Visual Archives</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-lime/50" />
        </div>
        <h2 className="font-display text-2xl md:text-4xl uppercase text-white tracking-widest mb-16 text-center px-6">
          GLIMPSE OF{' '}
          <span
            style={{
              background: 'linear-gradient(90deg, #C0FF00 0%, #00ffb3 50%, #00e5ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 12px rgba(192,255,0,0.7)) drop-shadow(0 0 28px rgba(0,229,255,0.4))',
            }}
          >
            NEXIFY&apos;25
          </span>
        </h2>

        <div className="w-[115%] relative transform rotate-[2deg] overflow-hidden">
          <div className="flex bg-void border-t-2 border-brand-purple/40 py-1.5 gap-3 px-2">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-6 h-3 rounded-sm bg-brand-purple/15 border border-brand-purple/25" />
            ))}
          </div>
          <div className="bg-black/70 py-3 overflow-hidden border-y border-brand-purple/20">
            <div className="flex gap-4 w-max animate-film-strip hover:[animation-play-state:paused]">
              {[...Array(3)].map((_, setIdx) => (
                <div key={setIdx} className="flex gap-4 flex-shrink-0 items-stretch">
                  {[
                    { src: '/Gallery/img5.JPG', label: 'Opening Ceremony' },
                    { src: '/Gallery/img2.JPG', label: 'Innovation Hub' },
                    { src: '/Gallery/img3.JPG', label: 'Late Night Grind' },
                    { src: '/Gallery/img4.jpeg', label: 'Team Moments' },
                  ].map((img, idx) => (
                    <div
                      key={`${setIdx}-${idx}`}
                      className="relative flex-shrink-0 rounded-lg overflow-hidden group"
                      style={{ width: '260px', height: '160px' }}
                    >
                      <Image src={img.src} alt={img.label} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="260px" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="flex bg-void border-b-2 border-brand-purple/40 py-1.5 gap-3 px-2">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-6 h-3 rounded-sm bg-brand-purple/15 border border-brand-purple/25" />
            ))}
          </div>
          <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-void to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-void to-transparent pointer-events-none" />
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section className="container mx-auto px-6 py-28 flex flex-col md:flex-row items-center justify-center gap-16 w-full z-10 relative">

        {/* Planet decoration */}
        <div
          className="absolute left-[-60px] bottom-0 w-72 h-72 pointer-events-none opacity-15 hidden lg:block"
          style={{ animation: 'float 14s ease-in-out infinite 2s' }}
        >
          <Image src="/planet-purple.png" alt="" fill className="object-contain" />
        </div>

        {/* Retro PC – mask-image blend into background */}
        <div
          className="relative w-64 h-64 md:w-[400px] md:h-[400px] flex-shrink-0"
          style={{
            animation: 'float 9s ease-in-out infinite',
            WebkitMaskImage:
              'radial-gradient(ellipse 72% 70% at 54% 54%, black 30%, rgba(0,0,0,0.85) 48%, rgba(0,0,0,0.4) 62%, transparent 78%)',
            maskImage:
              'radial-gradient(ellipse 72% 70% at 54% 54%, black 30%, rgba(0,0,0,0.85) 48%, rgba(0,0,0,0.4) 62%, transparent 78%)',
          }}
        >
          <Image
            src="/retro-pc.png"
            alt="Retro PC"
            fill
            className="object-contain"
            style={{
              filter:
                'drop-shadow(0 0 24px rgba(0,229,100,0.5)) drop-shadow(0 0 48px rgba(176,0,255,0.3)) brightness(1.08) contrast(1.02)',
            }}
          />
        </div>

        <div className="flex flex-col w-full max-w-lg text-center md:text-left relative gap-6">
          <h2 className="font-display text-3xl md:text-5xl uppercase text-white">
            STILL HAVE<br />
            <span className="text-gradient-space">QUESTIONS?</span>
          </h2>
          <p className="font-body text-text-dim text-sm leading-relaxed">
            Reach out to us — we&apos;re happy to help. Join our WhatsApp group for live updates or drop us an email.
          </p>

          {HOME_CONTACT_CARDS.map((item, i) => (
            <HomeContactCard key={i} {...item} />
          ))}
        </div>
      </section>

      <DualityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={markCompleted}
      />
    </div>
  );
}

/* ── Home contact card data ── */
const HOME_CONTACT_CARDS = [
  {
    href: 'https://chat.whatsapp.com/CPjDgtgFlK1Aex7A0fPkdR?mode=gi_t',
    target: '_blank' as const,
    color: '#25D366',
    label: 'Join WhatsApp Group',
    sub: 'Live updates & discussions',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    ),
  },
  {
    href: 'mailto:altrixclub@altaschool.tech',
    target: undefined,
    color: '#C0FF00',
    label: 'Write Us an Email',
    sub: 'altrixclub@altaschool.tech',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    href: 'https://wa.me/916299109213',
    target: '_blank' as const,
    color: '#B000FF',
    label: 'Contact for Queries',
    sub: '+91 62991 09213',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
];

/* ── Individual home contact card ── */
function HomeContactCard({
  href, target, color, label, sub, icon,
}: {
  href: string;
  target?: '_blank';
  color: string;
  label: string;
  sub: string;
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
      className="relative rounded-2xl p-5 flex items-center gap-4 w-full"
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
          width: 44,
          height: 44,
          borderRadius: 12,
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
      <div className="flex flex-col text-left flex-1 min-w-0">
        <span
          className="font-display text-xs tracking-widest uppercase"
          style={{ color: hovered ? color : `${color}cc`, transition: 'color 0.25s ease' }}
        >
          {label}
        </span>
        <span
          className="font-body text-xs mt-0.5 truncate"
          style={{ color: hovered ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.30)', transition: 'color 0.25s ease' }}
        >
          {sub}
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
