"use client";
import React, { useEffect, useState } from "react";

// ── Hackathon start: April 17, 2026, 9:00 AM IST (= 03:30 UTC) ──────────────
// ── Submission deadline: April 18, 2026, 11:30 AM IST (= 06:00 UTC) ─────────
const START  = new Date("2026-04-17T03:30:00.000Z").getTime();
const TARGET = new Date("2026-04-18T06:00:00.000Z").getTime();
const DURATION = TARGET - START; // 95 400 000 ms  (26.5 hours)

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

function calcTimeLeft(): TimeLeft {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    total: diff,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

const UNITS = ["days", "hours", "minutes", "seconds"] as const;
const LABELS: Record<(typeof UNITS)[number], string> = {
  days: "DAYS",
  hours: "HOURS",
  minutes: "MINS",
  seconds: "SECS",
};

export default function EventCountdown() {
  const [time, setTime] = useState<TimeLeft>(calcTimeLeft);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setTime(calcTimeLeft()), 1_000);
    return () => clearInterval(id);
  }, []);

  // Warning when < 3 hours left (fits a 26.5 h window better than 24 h)
  const isWarning = time.total > 0 && time.total < 3 * 3_600_000;
  const isLive = time.total <= 0;

  // Progress: how much of the hackathon has elapsed (fills left → right)
  const elapsed = DURATION - time.total;
  const progressPct = Math.min(100, (elapsed / DURATION) * 100).toFixed(2);

  return (
    <section className="w-full flex flex-col items-center px-4 py-10 relative z-20">
      {/* Section label */}
      <div className="flex flex-col items-center gap-2 mb-5">
        <div className="flex items-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C0FF00]/50" />
          <span
            className="text-[10px] sm:text-xs tracking-[0.3em] uppercase font-body"
            style={{ color: "#C0FF00" }}
          >
            Submission Deadline
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C0FF00]/50" />
        </div>

        {/* Live badge */}
        <span
          className="font-display text-[11px] sm:text-sm tracking-[0.35em] uppercase px-4 py-1 rounded-full flex items-center gap-2"
          style={{
            background: "rgba(192,255,0,0.09)",
            border: "1px solid rgba(192,255,0,0.35)",
            color: "#C0FF00",
            boxShadow: "0 0 20px rgba(192,255,0,0.18)",
            letterSpacing: "0.3em",
          }}
        >
          {/* Pulsing green dot */}
          <span
            className="w-2 h-2 rounded-full animate-pulse flex-shrink-0"
            style={{
              background: "#C0FF00",
              boxShadow: "0 0 8px #C0FF00",
            }}
          />
          ◈&nbsp;Hackathon Live
        </span>
      </div>

      {/* Main card */}
      <div
        className="relative w-full max-w-4xl rounded-[2rem] overflow-hidden"
        style={{
          background: "rgba(4,4,26,0.75)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(192,255,0,0.20)",
          boxShadow:
            "0 0 80px rgba(192,255,0,0.10), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {/* Top gradient line */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, #C0FF00, #B000FF, #C0FF00, transparent)",
            opacity: 0.9,
          }}
        />

        {/* Bottom progress bar — shows elapsed hackathon time */}
        <div
          className="absolute bottom-0 left-0 h-[3px] transition-all duration-1000"
          style={{
            width: `${progressPct}%`,
            background: isWarning
              ? "linear-gradient(90deg, #ff6584, #ff8c69)"
              : "linear-gradient(90deg, #C0FF00, #B000FF)",
            boxShadow: isWarning
              ? "0 0 12px rgba(255,101,132,0.6)"
              : "0 0 12px rgba(192,255,0,0.5)",
          }}
        />

        <div className="px-6 sm:px-10 py-8 sm:py-12">
          {/* Heading */}
          <p
            className="text-center font-display uppercase tracking-[0.3em] text-sm sm:text-base mb-8"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            NEXIFY&apos;26 · HACKATHON IN PROGRESS · ENDS 18 APR 11:30 AM
          </p>

          {isLive ? (
            /* ── SUBMISSIONS CLOSED ── */
            <div className="flex flex-col items-center gap-4 py-4">
              <div
                className="text-4xl sm:text-6xl font-display font-black tracking-widest"
                style={{
                  background: "linear-gradient(135deg, #ff6584, #ff8c69)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 28px rgba(255,101,132,0.7))",
                }}
              >
                🏁 TIME&apos;S UP!
              </div>
              <p className="font-body text-sm tracking-widest text-white/40 uppercase">
                SUBMISSIONS FOR NEXIFY&apos;26 ARE NOW CLOSED
              </p>
            </div>
          ) : (
            /* ── COUNTDOWN GRID ── */
            <div className="grid grid-cols-4 gap-3 sm:gap-5">
              {UNITS.map((unit, i) => {
                const val = mounted ? time[unit] : 0;
                const isLast = i === UNITS.length - 1;
                return (
                  <React.Fragment key={unit}>
                    <div className="flex flex-col items-center gap-3">
                      {/* Digit box */}
                      <div
                        className="relative w-full rounded-xl sm:rounded-2xl flex items-center justify-center overflow-hidden"
                        style={{
                          aspectRatio: "1 / 1.05",
                          background:
                            "linear-gradient(145deg, rgba(192,255,0,0.08) 0%, rgba(4,4,26,0.85) 100%)",
                          border: isWarning
                            ? "1px solid rgba(255,101,132,0.35)"
                            : "1px solid rgba(192,255,0,0.22)",
                          boxShadow: isWarning
                            ? "0 0 24px rgba(255,101,132,0.15), inset 0 0 30px rgba(255,101,132,0.05)"
                            : "0 0 24px rgba(192,255,0,0.08), inset 0 0 30px rgba(192,255,0,0.04)",
                        }}
                      >
                        {/* Horizontal separator */}
                        <div
                          className="absolute inset-x-0 top-1/2 h-px"
                          style={{
                            background: isWarning
                              ? "rgba(255,101,132,0.12)"
                              : "rgba(192,255,0,0.10)",
                          }}
                        />
                        <span
                          className="font-display font-black leading-none relative z-10"
                          style={{
                            fontSize: "clamp(1.8rem, 7vw, 4.5rem)",
                            background: isWarning
                              ? "linear-gradient(135deg, #ff6584, #ff8c69)"
                              : "linear-gradient(135deg, #ffffff 0%, #d0ffb0 40%, #C0FF00 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            filter: isWarning
                              ? "drop-shadow(0 0 16px rgba(255,101,132,0.5))"
                              : "drop-shadow(0 0 16px rgba(192,255,0,0.45))",
                          }}
                        >
                          {pad(val)}
                        </span>
                      </div>

                      {/* Unit label */}
                      <span
                        className="font-display text-[9px] sm:text-[11px] tracking-[0.3em] sm:tracking-[0.4em]"
                        style={{ color: "rgba(255,255,255,0.35)" }}
                      >
                        {LABELS[unit]}
                      </span>
                    </div>

                    {/* Separator — hidden on last */}
                    {!isLast && <div className="hidden" aria-hidden />}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {/* Status row */}
          {!isLive && (
            <div className="flex flex-col items-center gap-2 mt-7">
              <div className="flex items-center justify-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse"
                  style={{
                    background: isWarning ? "#ff6584" : "#C0FF00",
                    boxShadow: isWarning ? "0 0 8px #ff6584" : "0 0 8px #C0FF00",
                  }}
                />
                <span
                  className="font-body text-[10px] sm:text-xs tracking-[0.25em] uppercase"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  {isWarning
                    ? "⚠️  FINAL HOURS — SUBMIT NOW!"
                    : "HACKATHON IN PROGRESS · SUBMISSION DEADLINE FRI 18 APR"}
                </span>
              </div>

              {/* Elapsed / remaining micro-label */}
              <span
                className="font-body text-[9px] sm:text-[10px] tracking-[0.2em] uppercase"
                style={{ color: "rgba(255,255,255,0.18)" }}
              >
                {`${Math.round(elapsed / 3_600_000)} / 26.5 hrs elapsed`}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
