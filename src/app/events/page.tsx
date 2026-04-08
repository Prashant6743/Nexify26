import React from 'react';
import Image from 'next/image';
import NFTCard from '@/components/ui/NFTCard';
import BlockchainTimeline from '@/components/BlockchainTimeline';
import { Cpu, Globe, Rocket, Shield, Heart, Zap } from 'lucide-react';

export default function EventsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">

      <div className="container mx-auto px-6 py-12 flex flex-col items-center relative z-10">

        {/* Floating space decorations */}
        <div
          className="absolute right-[-40px] top-20 w-[300px] h-[300px] md:w-[420px] md:h-[420px] pointer-events-none opacity-20 hidden lg:block"
          style={{ animation: 'float 12s ease-in-out infinite' }}
        >
          <Image src="/planet-purple.png" alt="" fill className="object-contain drop-shadow-[0_0_60px_rgba(176,0,255,0.4)]" />
        </div>

        <div
          className="absolute left-10 top-[30%] w-28 h-28 pointer-events-none hidden lg:block"
          style={{ animation: 'float 9s ease-in-out infinite 2s' }}
        >
          <Image src="/asteroid.png" alt="" fill className="object-contain opacity-40 rotate-45 drop-shadow-[0_0_15px_rgba(192,255,0,0.3)]" />
        </div>

        <div
          className="absolute right-20 bottom-[10%] w-20 h-20 pointer-events-none hidden lg:block"
          style={{ animation: 'float 11s ease-in-out infinite 5s' }}
        >
          <Image src="/asteroid.png" alt="" fill className="object-contain opacity-30 -rotate-20" />
        </div>

        {/* Page Header */}
        <div className="flex flex-col items-center text-center mb-20 w-full relative mt-8">
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full"
            style={{
              background: 'rgba(192,255,0,0.05)',
              border: '1px solid rgba(192,255,0,0.2)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse shadow-[0_0_6px_#C0FF00]" />
            <span className="font-body text-brand-lime text-[11px] uppercase tracking-[0.25em]">April 17–18, 2026</span>
          </div>

          <h1
            className="font-display text-5xl md:text-7xl lg:text-8xl uppercase leading-[0.85] mb-6"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #e0d0ff 40%, #C0FF00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 30px rgba(192,255,0,0.2))',
            }}
          >
            ROADMAP &amp;<br />EVENTS
          </h1>
          <p
            className="font-body text-text-dim text-sm md:text-base uppercase tracking-[0.3em] px-6 py-2 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            YOUR JOURNEY THROUGH THE COSMOS
          </p>
        </div>

        {/* Hackathon Roadmap Timeline */}
        <div className="w-full flex flex-col gap-12 mb-28 items-center">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-purple/60" />
            <h2 className="font-display text-2xl md:text-4xl text-white uppercase text-center">
              HACKATHON <span
                style={{
                  background: 'linear-gradient(135deg, #B000FF, #ff6bff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >ROADMAP</span>
            </h2>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-purple/60" />
          </div>
          <BlockchainTimeline />
        </div>

        {/* Hackathon Themes */}
        <div className="w-full flex flex-col items-center mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-lime/50" />
            <span className="font-body text-brand-lime text-xs uppercase tracking-[0.3em]">Choose Your Path</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-lime/50" />
          </div>
          <h2 className="font-display text-2xl md:text-4xl text-white uppercase mb-14 text-center">
            HACKATHON <span
              style={{
                background: 'linear-gradient(135deg, #C0FF00, #B000FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >THEMES</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mb-28 z-10">
          <NFTCard track="AI & GenAI" rarity="LEGENDARY" icon={Cpu} description="Development of intelligent systems, automation tools, and next-generation AI-based products.">
            <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-white/10"><span className="text-brand-lime">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: HIGH</span></div>
          </NFTCard>
          <NFTCard track="Web3 & Decentralized" rarity="EPIC" icon={Globe} description="Blockchain applications, smart contracts, and decentralized applications.">
            <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-white/10"><span className="text-brand-purple">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: HIGH</span></div>
          </NFTCard>
          <NFTCard track="FinTech & Economy" rarity="RARE" icon={Rocket} description="Digital payments, financial services innovation, and financial inclusion technologies.">
            <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-white/10"><span className="text-white">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: MOD</span></div>
          </NFTCard>
          <NFTCard track="Cybersecurity" rarity="EPIC" icon={Shield} description="Security solutions, privacy platforms, and threat mitigation systems.">
            <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-white/10"><span className="text-brand-purple">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: HIGH</span></div>
          </NFTCard>
          <NFTCard track="SDG & Impact" rarity="RARE" icon={Heart} description="Projects must align with at least one of the 17 United Nations Sustainable Development Goals.">
            <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-white/10"><span className="text-brand-lime">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: MOD</span></div>
          </NFTCard>
          <NFTCard track="Open Innovation" rarity="LEGENDARY" icon={Zap} description="Select any domain or real-world problem but must develop a practical, deployable solution.">
            <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-white/10"><span className="text-white">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: MOD</span></div>
          </NFTCard>
        </div>

        {/* Event Timeline */}
        <div className="w-full flex flex-col gap-8 mb-24 items-center">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-lime/60" />
            <div className="flex flex-col items-center">
              <span className="font-body text-brand-lime text-xs uppercase tracking-[0.3em] mb-1">Offline · April 17–18</span>
              <h2 className="font-display text-2xl md:text-4xl text-white uppercase text-center">
                EVENT <span
                  style={{
                    background: 'linear-gradient(135deg, #C0FF00, #B000FF)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >TIMELINE</span>
              </h2>
            </div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-lime/60" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
            {/* Day 1 */}
            <div
              className="rounded-3xl p-8 relative overflow-hidden"
              style={{
                background: 'rgba(4,4,26,0.7)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(192,255,0,0.2)',
                boxShadow: '0 0 40px rgba(192,255,0,0.06)',
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-lime/40 to-transparent" />
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-lime rounded-full mix-blend-screen opacity-40 blur-md animate-pulse" />
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(192,255,0,0.4)]"
                  style={{ background: 'rgba(192,255,0,0.15)', border: '1px solid rgba(192,255,0,0.3)' }}
                >
                  <span className="font-display text-brand-lime text-sm">01</span>
                </div>
                <div>
                  <p className="font-display text-brand-lime text-lg tracking-widest uppercase leading-none">Day 1</p>
                  <p className="font-body text-text-dim text-xs uppercase tracking-wider">Friday, April 17</p>
                </div>
              </div>
              <div className="relative space-y-0">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-lime/60 via-brand-lime/20 to-transparent" />
                {[
                  { time: '9:00 am', label: 'Registrations & Check-ins', highlight: true },
                  { time: '10:30 am', label: 'Speaker Session', highlight: false },
                  { time: '11:00 am', label: 'Hackathon Begins 🚀', highlight: true },
                  { time: '2:00 pm', label: 'Lunch Break 🍱', highlight: false },
                  { time: '6:00 pm', label: 'Evening Snacks ☕', highlight: false },
                  { time: '9:00 pm', label: 'Dinner 🍽️', highlight: false },
                  { time: 'Night', label: 'Tea / Coffee Breaks', highlight: false },
                ].map((ev, i) => (
                  <div key={i} className="flex items-start gap-4 pl-1 pb-5 relative group">
                    <div className={`flex-shrink-0 mt-1 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-125 ${ev.highlight ? 'bg-brand-lime border-brand-lime shadow-[0_0_10px_rgba(192,255,0,0.6)]' : 'border-brand-lime/30'}`} style={{ background: ev.highlight ? '#C0FF00' : 'rgba(192,255,0,0.05)' }}>
                      <div className={`w-2 h-2 rounded-full ${ev.highlight ? 'bg-void' : 'bg-brand-lime/40'}`} />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-display text-brand-lime text-xs tracking-widest uppercase mb-0.5">{ev.time}</span>
                      <span className={`font-body text-sm leading-snug ${ev.highlight ? 'text-white font-semibold' : 'text-text-dim'}`}>{ev.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Day 2 */}
            <div>
              <div
                className="rounded-3xl p-8 relative overflow-hidden"
                style={{
                  background: 'rgba(4,4,26,0.7)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(176,0,255,0.2)',
                  boxShadow: '0 0 40px rgba(176,0,255,0.08)',
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-purple rounded-full mix-blend-screen opacity-40 blur-md animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="flex items-center gap-3 mb-8">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(176,0,255,0.4)]"
                    style={{ background: 'rgba(176,0,255,0.15)', border: '1px solid rgba(176,0,255,0.3)' }}
                  >
                    <span className="font-display text-brand-purple text-sm">02</span>
                  </div>
                  <div>
                    <p className="font-display text-brand-purple text-lg tracking-widest uppercase leading-none">Day 2</p>
                    <p className="font-body text-text-dim text-xs uppercase tracking-wider">Saturday, April 18 · Final Judging</p>
                  </div>
                </div>
                <div className="relative space-y-0">
                  <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-purple/60 via-brand-purple/20 to-transparent" />
                  {[
                    { time: '7:00 am', label: 'Breakfast 🍳', highlight: false },
                    { time: '10:30 am', label: 'Hackathon Ends — Code Freeze 🧊', highlight: true },
                    { time: '10:30 am', label: 'Judging Session Begins', highlight: false },
                    { time: '1:00 pm', label: 'Closing Ceremony & Winner Announcement 🏆', highlight: true },
                  ].map((ev, i) => (
                    <div key={i} className="flex items-start gap-4 pl-1 pb-5 relative group">
                      <div className={`flex-shrink-0 mt-1 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-125 ${ev.highlight ? 'border-brand-purple shadow-[0_0_10px_rgba(176,0,255,0.6)]' : 'border-brand-purple/30'}`} style={{ background: ev.highlight ? '#B000FF' : 'rgba(176,0,255,0.05)' }}>
                        <div className={`w-2 h-2 rounded-full ${ev.highlight ? 'bg-white' : 'bg-brand-purple/40'}`} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-display text-brand-purple text-xs tracking-widest uppercase mb-0.5">{ev.time}</span>
                        <span className={`font-body text-sm leading-snug ${ev.highlight ? 'text-white font-semibold' : 'text-text-dim'}`}>{ev.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Throughout event */}
              <div
                className="mt-5 rounded-2xl p-6 relative overflow-hidden"
                style={{
                  background: 'rgba(4,4,26,0.5)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <p className="font-display text-xs text-text-dim uppercase tracking-widest mb-4">Throughout Event</p>
                <div className="space-y-3">
                  {[
                    '🧑‍🏫  2 Mentoring / Judging Sessions',
                    '🎉  Evening Fun Event at 5 PM on Day 1',
                    '☕  Tea & Coffee available all night',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 font-body text-text-primary text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-lime flex-shrink-0 shadow-[0_0_6px_#C0FF00]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rules & Prizes */}
        <div className="flex flex-col gap-12 w-full max-w-4xl mx-auto mb-24 z-10">

          {/* Planet decoration between sections */}
          <div className="flex justify-center">
            <div className="w-48 h-2 rounded-full opacity-30" style={{ background: 'linear-gradient(90deg, transparent, #B000FF, transparent)' }} />
          </div>

          {/* Floating asteroid mid-page */}
          <div className="relative">
            <div
              className="absolute -right-16 top-1/2 -translate-y-1/2 w-24 h-24 pointer-events-none hidden lg:block"
              style={{ animation: 'float 10s ease-in-out infinite 1s' }}
            >
              <Image src="/asteroid.png" alt="" fill className="object-contain opacity-25 rotate-20" />
            </div>

            {/* Rules */}
            <div className="flex items-center gap-4 mb-8">
              <div
                className="w-4 h-4 rounded-sm"
                style={{ background: '#B000FF', boxShadow: '0 0 12px #B000FF' }}
              />
              <h2 className="font-display text-2xl tracking-widest uppercase text-white">HACKATHON RULES</h2>
            </div>
            <div
              className="p-6 md:p-8 font-body text-sm text-text-dim space-y-5 relative overflow-hidden rounded-3xl"
              style={{
                background: 'rgba(4,4,26,0.7)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(176,0,255,0.2)',
                boxShadow: '0 0 40px rgba(176,0,255,0.07)',
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />
              {[
                ['TEAM SIZE', '2–4 MEMBERS', 'white'],
                ['ELIGIBILITY', 'OPEN TO STUDENT DEVELOPERS, DESIGNERS, FREELANCERS, AND STARTUP TEAMS', 'white'],
                ['DUALITY AI CHALLENGE', 'MANDATORY SIGNUP FOR ALL PARTICIPANTS TO BE ELIGIBLE FOR JUDGING', '#C0FF00'],
                ['SUBMISSION', 'PROJECTS MUST BE OPEN SOURCE AND ADDRESS A REAL-LIFE PROBLEM WITH PRACTICAL VALUE', 'white'],
              ].map(([key, val, col], i) => (
                <div key={i} className="flex flex-col gap-1 pb-5 border-b border-white/5 last:border-0 last:pb-0">
                  <span className="font-display text-xs tracking-widest" style={{ color: col }}>{'>'} {key}</span>
                  <span className="text-text-dim leading-relaxed">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prizes */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div
                className="w-4 h-4 rounded-sm"
                style={{ background: '#C0FF00', boxShadow: '0 0 12px #C0FF00' }}
              />
              <h2 className="font-display text-2xl tracking-widest uppercase text-white">PRIZE POOL (₹ 50,000+)</h2>
            </div>
            <div
              className="p-6 md:p-8 font-body text-sm relative rounded-3xl"
              style={{
                background: 'rgba(4,4,26,0.7)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(192,255,0,0.15)',
                boxShadow: '0 0 40px rgba(192,255,0,0.06)',
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-lime/40 to-transparent" />
              <div className="relative z-10 flex flex-col gap-5">
                {[
                  { emoji: '🏆', label: 'WINNER', amount: '₹20,000', color: '#C0FF00' },
                  { emoji: '🥈', label: '1ST RUNNER-UP', amount: '₹15,000', color: '#ffffff' },
                  { emoji: '🥉', label: '2ND RUNNER-UP', amount: '₹10,000', color: '#B000FF' },
                  { emoji: '📜', label: 'ALL PARTICIPANTS', amount: 'CERTIFICATES & SWAGS', color: '#8888aa' },
                ].map((p, i) => (
                  <div key={i} className="flex justify-between items-center pb-5 border-b border-white/5 last:border-0 last:pb-0">
                    <span className="text-text-primary flex items-center gap-3">
                      <span className="text-xl">{p.emoji}</span>
                      <span style={{ color: p.color }}>{p.label}</span>
                    </span>
                    <span className="font-display text-2xl md:text-3xl" style={{ color: p.color, textShadow: i <= 2 ? `0 0 20px ${p.color}50` : 'none' }}>
                      {p.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
