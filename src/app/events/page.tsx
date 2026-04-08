import React from 'react';
import Image from 'next/image';

const THEMES = [
  {
    track: 'AI & GenAI',
    code: 'TRK-01',
    difficulty: 'HIGH',
    accent: '#C0FF00',
    img: '/pixel-cube.png',
    description: 'Intelligent systems, automation tools, and next-generation AI-based products.',
  },
  {
    track: 'Web3 & Decentralized',
    code: 'TRK-02',
    difficulty: 'HIGH',
    accent: '#B000FF',
    img: '/pixel-diamond.png',
    description: 'Blockchain applications, smart contracts, and decentralized applications.',
  },
  {
    track: 'FinTech & Economy',
    code: 'TRK-03',
    difficulty: 'MOD',
    accent: '#00e5ff',
    img: '/pixel-floppy.png',
    description: 'Digital payments, financial services innovation, and financial inclusion tech.',
  },
  {
    track: 'Cybersecurity',
    code: 'TRK-04',
    difficulty: 'HIGH',
    accent: '#B000FF',
    img: '/pixel-diamond.png',
    description: 'Security solutions, privacy platforms, and threat mitigation systems.',
  },
  {
    track: 'SDG & Impact',
    code: 'TRK-05',
    difficulty: 'MOD',
    accent: '#C0FF00',
    img: '/pixel-floppy.png',
    description: 'Projects aligned with the 17 UN Sustainable Development Goals.',
  },
  {
    track: 'Open Innovation',
    code: 'TRK-06',
    difficulty: 'MOD',
    accent: '#00e5ff',
    img: '/pixel-cube.png',
    description: 'Any domain or real-world problem — must be practical and deployable.',
  },
];

const ROADMAP = [
  { id: '01', title: 'Idea Submission',       date: '28 MAR – 10 APR', done: true  },
  { id: '02', title: 'Q&A & Guidance',        date: '01 APR',          done: true  },
  { id: '03', title: 'Registration Ends',     date: '08 APR',          done: true  },
  { id: '04', title: 'Shortlisting Results',  date: '11 APR',          done: true  },
  { id: '05', title: 'Offline Round Begins',  date: '17 APR',          done: false, active: true },
];

const DAY1 = [
  { time: '9:00 AM',  label: 'Registrations & Check-ins',  key: true },
  { time: '10:30 AM', label: 'Speaker Session',             key: false },
  { time: '11:00 AM', label: 'Hackathon Begins 🚀',         key: true },
  { time: '2:00 PM',  label: 'Lunch Break 🍱',              key: false },
  { time: '5:00 PM',  label: 'Evening Fun Event 🎉',        key: true },
  { time: '6:00 PM',  label: 'Evening Snacks ☕',           key: false },
  { time: '9:00 PM',  label: 'Dinner 🍽️',                  key: false },
  { time: 'All Night', label: 'Tea / Coffee Breaks',        key: false },
];

const DAY2 = [
  { time: '7:00 AM',  label: 'Breakfast 🍳',                          key: false },
  { time: '10:30 AM', label: 'Code Freeze 🧊',                        key: true  },
  { time: '10:30 AM', label: 'Judging Session Begins',                key: false },
  { time: '1:00 PM',  label: 'Closing Ceremony & Winner Announcement 🏆', key: true },
];

const RULES = [
  { key: 'TEAM SIZE',            val: '2–4 Members per team', color: '#C0FF00' },
  { key: 'ELIGIBILITY',         val: 'Open to student developers, designers, freelancers & startup teams.', color: '#ffffff' },
  { key: 'DUALITY AI CHALLENGE', val: 'Mandatory signup for all participants to be eligible for judging.', color: '#C0FF00' },
  { key: 'SUBMISSION',          val: 'Projects must be open source and address a real-life problem with practical value.', color: '#ffffff' },
];

const PRIZES = [
  { emoji: '🏆', label: 'Title Winner',      amount: '₹20,000', color: '#C0FF00', glow: 'rgba(192,255,0,0.4)' },
  { emoji: '🥈', label: '1st Runner-Up',     amount: '₹15,000', color: '#B000FF', glow: 'rgba(176,0,255,0.3)' },
  { emoji: '🥉', label: '2nd Runner-Up',     amount: '₹10,000', color: '#00e5ff', glow: 'rgba(0,229,255,0.25)' },
  { emoji: '📜', label: 'All Participants',  amount: 'Certs & Swag', color: '#8888aa', glow: 'none' },
];

export default function EventsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="container mx-auto px-6 py-12 flex flex-col items-center relative z-10 max-w-7xl">

        {/* ── Page Header ── */}
        <div className="flex flex-col items-center text-center mb-24 w-full mt-8">
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full"
            style={{ background: 'rgba(192,255,0,0.05)', border: '1px solid rgba(192,255,0,0.2)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse shadow-[0_0_6px_#C0FF00]" />
            <span className="font-body text-brand-lime text-[11px] uppercase tracking-[0.25em]">April 17–18, 2026</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase leading-[0.85] mb-6 text-white">
            ROADMAP<br /><span style={{ color: '#C0FF00' }}>&amp;</span> EVENTS
          </h1>
          <p
            className="font-body text-text-dim text-sm md:text-base uppercase tracking-[0.3em] px-6 py-2 rounded-full"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            YOUR JOURNEY THROUGH THE COSMOS
          </p>
        </div>

        {/* ── Hackathon Roadmap ── */}
        <section className="w-full mb-28">
          <SectionLabel text="Hackathon Roadmap" color="#B000FF" />
          <h2 className="font-display text-2xl md:text-4xl text-white uppercase text-center mb-12">
            THE <span style={{ color: '#B000FF' }}>ROADMAP</span>
          </h2>

          {/* Horizontal timeline */}
          <div className="relative w-full overflow-x-auto pb-4">
            <div className="flex items-start min-w-max mx-auto px-8 gap-0">
              {ROADMAP.map((step, i) => (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center w-44">
                    {/* Node */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-display text-sm mb-4 relative z-10 transition-transform duration-300 hover:scale-110"
                      style={{
                        background: step.active
                          ? 'rgba(192,255,0,0.15)'
                          : step.done
                          ? 'rgba(176,0,255,0.1)'
                          : 'rgba(255,255,255,0.03)',
                        border: step.active
                          ? '1px solid rgba(192,255,0,0.6)'
                          : step.done
                          ? '1px solid rgba(176,0,255,0.4)'
                          : '1px solid rgba(255,255,255,0.1)',
                        boxShadow: step.active
                          ? '0 0 20px rgba(192,255,0,0.3)'
                          : step.done
                          ? '0 0 12px rgba(176,0,255,0.2)'
                          : 'none',
                        color: step.active ? '#C0FF00' : step.done ? '#B000FF' : '#555577',
                      }}
                    >
                      {step.id}
                    </div>
                    {/* Label */}
                    <p
                      className="font-display text-xs uppercase tracking-wide text-center leading-tight mb-1"
                      style={{ color: step.active ? '#C0FF00' : step.done ? '#ffffff' : '#555577' }}
                    >
                      {step.title}
                    </p>
                    <p className="font-body text-[10px] text-text-dim text-center">{step.date}</p>
                    {step.active && (
                      <span
                        className="mt-2 font-body text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(192,255,0,0.1)', color: '#C0FF00', border: '1px solid rgba(192,255,0,0.3)' }}
                      >
                        UPCOMING
                      </span>
                    )}
                  </div>
                  {/* Connector */}
                  {i < ROADMAP.length - 1 && (
                    <div className="flex-1 flex items-start pt-6 min-w-8">
                      <div
                        className="w-full h-px"
                        style={{
                          background: i < ROADMAP.findIndex(r => r.active)
                            ? 'linear-gradient(90deg, rgba(176,0,255,0.6), rgba(176,0,255,0.4))'
                            : 'rgba(255,255,255,0.08)',
                        }}
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── Hackathon Themes ── */}
        <section className="w-full mb-28">
          <SectionLabel text="Choose Your Path" color="#C0FF00" />
          <h2 className="font-display text-2xl md:text-4xl text-white uppercase text-center mb-14">
            HACKATHON <span style={{ color: '#C0FF00' }}>THEMES</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px w-full" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', overflow: 'hidden' }}>
            {THEMES.map((theme, i) => (
              <div
                key={i}
                className="group relative flex flex-col p-7 transition-colors duration-200 cursor-default"
                style={{
                  background: 'rgba(4,4,26,0.92)',
                  borderRight: (i % 3 !== 2) ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  borderBottom: (i < 3) ? '1px solid rgba(255,255,255,0.06)' : 'none',
                }}
              >
                {/* Pixel asset — top right, masked to dissolve into background */}
                <div
                  className="absolute top-4 right-4 w-20 h-20 pointer-events-none"
                  style={{
                    WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 60% 40%, black 25%, rgba(0,0,0,0.5) 55%, transparent 80%)',
                    maskImage: 'radial-gradient(ellipse 70% 70% at 60% 40%, black 25%, rgba(0,0,0,0.5) 55%, transparent 80%)',
                    opacity: 0.55,
                  }}
                >
                  <Image src={theme.img} alt="" fill className="object-contain" />
                </div>

                {/* Track code */}
                <span className="font-body text-[10px] uppercase tracking-[0.3em] text-text-dim mb-5">{theme.code}</span>

                {/* Title */}
                <h3 className="font-display text-xl uppercase text-white mb-3 leading-tight pr-20">
                  {theme.track}
                </h3>

                {/* Divider */}
                <div className="w-8 h-px mb-4" style={{ background: theme.accent }} />

                <p className="font-body text-sm text-text-dim leading-relaxed flex-1">{theme.description}</p>

                <div className="flex items-center justify-between mt-6 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <span className="font-body text-[10px] uppercase tracking-widest text-text-dim">PRIZE POOL: ₹50K+</span>
                  <span
                    className="font-body text-[10px] uppercase tracking-widest px-2 py-0.5"
                    style={{ color: theme.accent, border: `1px solid ${theme.accent}30` }}
                  >
                    {theme.difficulty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Event Schedule ── */}
        <section className="w-full mb-24">
          <SectionLabel text="Offline · April 17–18" color="#C0FF00" />
          <h2 className="font-display text-2xl md:text-4xl text-white uppercase text-center mb-14">
            EVENT <span style={{ color: '#C0FF00' }}>SCHEDULE</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto">
            {/* Day 1 */}
            <ScheduleCard
              day="01"
              dayLabel="Day 1"
              date="Friday, April 17"
              accentColor="#C0FF00"
              accentRgb="192,255,0"
              events={DAY1}
            />

            {/* Day 2 + Throughout */}
            <div className="flex flex-col gap-6">
              <ScheduleCard
                day="02"
                dayLabel="Day 2"
                date="Saturday, April 18 · Final Judging"
                accentColor="#B000FF"
                accentRgb="176,0,255"
                events={DAY2}
              />

              {/* Throughout */}
              <div
                className="rounded-2xl p-6 relative overflow-hidden"
                style={{
                  background: 'rgba(4,4,26,0.5)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <p className="font-display text-xs text-text-dim uppercase tracking-[0.25em] mb-4">Throughout Event</p>
                <div className="space-y-3">
                  {[
                    '🧑‍🏫  2 Mentoring / Judging Sessions',
                    '🎉  Evening Fun Event at 5 PM on Day 1',
                    '☕  Tea & Coffee available all night',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 font-body text-text-primary text-sm">
                      <div className="w-1 h-1 rounded-full bg-brand-lime flex-shrink-0 shadow-[0_0_6px_#C0FF00]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Rules & Prizes ── */}
        <section className="w-full max-w-4xl mx-auto mb-20 grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Rules */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-5 rounded-sm" style={{ background: '#B000FF', boxShadow: '0 0 10px #B000FF' }} />
              <h2 className="font-display text-xl tracking-widest uppercase text-white">Hackathon Rules</h2>
            </div>
            <div
              className="p-7 rounded-2xl relative overflow-hidden space-y-5"
              style={{
                background: 'rgba(4,4,26,0.7)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(176,0,255,0.2)',
                boxShadow: '0 0 30px rgba(176,0,255,0.06)',
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />
              {RULES.map(({ key, val, color }, i) => (
                <div key={i} className="pb-5 border-b last:border-0 last:pb-0" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <span className="font-display text-[10px] tracking-[0.2em] uppercase block mb-1" style={{ color }}>
                    {key}
                  </span>
                  <span className="font-body text-sm text-text-dim leading-relaxed">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prizes */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-5 rounded-sm" style={{ background: '#C0FF00', boxShadow: '0 0 10px #C0FF00' }} />
              <h2 className="font-display text-xl tracking-widest uppercase text-white">Prize Pool ₹50,000+</h2>
            </div>
            <div
              className="p-7 rounded-2xl relative overflow-hidden"
              style={{
                background: 'rgba(4,4,26,0.7)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(192,255,0,0.15)',
                boxShadow: '0 0 30px rgba(192,255,0,0.05)',
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-lime/40 to-transparent" />
              <div className="flex flex-col gap-5">
                {PRIZES.map((p, i) => (
                  <div key={i} className="flex justify-between items-center pb-5 border-b last:border-0 last:pb-0" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                    <span className="flex items-center gap-3">
                      <span className="text-xl">{p.emoji}</span>
                      <span className="font-body text-sm" style={{ color: p.color }}>{p.label}</span>
                    </span>
                    <span
                      className="font-display text-xl md:text-2xl"
                      style={{ color: p.color, textShadow: i <= 2 ? `0 0 16px ${p.color}` : 'none' }}
                    >
                      {p.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}

/* ── Shared section label ── */
function SectionLabel({ text, color }: { text: string; color: string }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-4">
      <div className="h-px w-12" style={{ background: `linear-gradient(90deg, transparent, ${color}50)` }} />
      <span className="font-body text-xs uppercase tracking-[0.3em]" style={{ color }}>
        {text}
      </span>
      <div className="h-px w-12" style={{ background: `linear-gradient(270deg, transparent, ${color}50)` }} />
    </div>
  );
}

/* ── Schedule card ── */
function ScheduleCard({ day, dayLabel, date, accentColor, accentRgb, events }: {
  day: string;
  dayLabel: string;
  date: string;
  accentColor: string;
  accentRgb: string;
  events: { time: string; label: string; key: boolean }[];
}) {
  return (
    <div
      className="rounded-2xl p-7 relative overflow-hidden"
      style={{
        background: 'rgba(4,4,26,0.72)',
        backdropFilter: 'blur(20px)',
        border: `1px solid rgba(${accentRgb},0.22)`,
        boxShadow: `0 0 30px rgba(${accentRgb},0.07)`,
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, rgba(${accentRgb},0.5), transparent)` }}
      />

      {/* Day header */}
      <div className="flex items-center gap-3 mb-8">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `rgba(${accentRgb},0.12)`,
            border: `1px solid rgba(${accentRgb},0.3)`,
            boxShadow: `0 0 16px rgba(${accentRgb},0.25)`,
          }}
        >
          <span className="font-display text-sm" style={{ color: accentColor }}>{day}</span>
        </div>
        <div>
          <p className="font-display text-base tracking-widest uppercase leading-none" style={{ color: accentColor }}>
            {dayLabel}
          </p>
          <p className="font-body text-[11px] text-text-dim uppercase tracking-wider mt-0.5">{date}</p>
        </div>
      </div>

      {/* Events list */}
      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-[10px] top-2 bottom-0 w-px"
          style={{ background: `linear-gradient(180deg, rgba(${accentRgb},0.5), transparent)` }}
        />
        <div className="space-y-0">
          {events.map((ev, i) => (
            <div key={i} className="flex items-start gap-4 pl-1 pb-5 group">
              {/* Dot */}
              <div
                className="flex-shrink-0 mt-1 w-5 h-5 rounded-full border flex items-center justify-center transition-transform duration-200 group-hover:scale-125"
                style={{
                  background: ev.key ? accentColor : `rgba(${accentRgb},0.05)`,
                  borderColor: ev.key ? accentColor : `rgba(${accentRgb},0.25)`,
                  boxShadow: ev.key ? `0 0 8px rgba(${accentRgb},0.6)` : 'none',
                }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: ev.key ? (accentColor === '#C0FF00' ? '#02020a' : '#ffffff') : `rgba(${accentRgb},0.4)` }}
                />
              </div>
              <div>
                <span
                  className="font-display text-[10px] tracking-widest uppercase block mb-0.5"
                  style={{ color: accentColor }}
                >
                  {ev.time}
                </span>
                <span className={`font-body text-sm leading-snug ${ev.key ? 'text-white' : 'text-text-dim'}`}>
                  {ev.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
