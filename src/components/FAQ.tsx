"use client";
import React, { useState } from "react";

const faqs = [
  {
    q: "Who can participate in Nexify'26?",
    a: "Nexify'26 is open to all students, developers, designers, and innovators from across India. Whether you're a beginner or an experienced hacker, everyone is welcome to participate.",
    icon: "👥",
  },
  {
    q: "Is there any registration fee?",
    a: "Registration is free for now. Some limited slots may include premium perks based on final confirmations.",
    icon: "🎟️",
  },
  {
    q: "Where is the hackathon held?",
    a: "The hackathon will be held at Sushant University, Gurugram, in a fully offline format with dedicated hacking spaces and infrastructure.",
    icon: "📍",
  },
  {
    q: "What is the prize pool?",
    a: "The total prize pool includes ₹40,000+ cash rewards along with sponsored goodies and perks for winners across different tracks.",
    icon: "🏆",
  },
  {
    q: "Do I need prior hackathon experience?",
    a: "No. Beginners are absolutely welcome. We'll have mentors, guidance, and a supportive environment to help you build and learn.",
    icon: "🚀",
  },
  {
    q: "What should I bring to the hackathon?",
    a: "Bring your laptop, charger, ID card, and any hardware or tools you may need. Internet, workspace, and basic support will be provided.",
    icon: "💻",
  },
  {
    q: "Will food and accommodation be provided?",
    a: "Yes, food will be provided throughout the event. Basic overnight stay arrangements will also be available for participants.",
    icon: "🍕",
  },
  {
    q: "What are the judging criteria?",
    a: "Projects will be evaluated based on innovation and creativity, technical implementation, real-world impact, UI/UX and presentation, and feasibility and scalability.",
    icon: "⚖️",
  },
  {
    q: "What is the Duality AI Track?",
    a: "The Duality AI Track focuses on building AI-powered solutions, especially using generative AI and real-world applications aligned with industry trends.",
    icon: "🤖",
  },
  {
    q: "How do I stay updated?",
    a: "All updates will be shared via our official WhatsApp group, email, and social media channels. Make sure to stay connected.",
    icon: "📡",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) =>
    setOpenIdx((prev) => (prev === idx ? null : idx));

  return (
    <div className="w-full flex flex-col gap-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className="relative group"
          >
            {/* Glow ring on open */}
            {isOpen && (
              <div
                className="absolute -inset-px rounded-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(192,255,0,0.4), rgba(176,0,255,0.4))",
                  filter: "blur(6px)",
                  opacity: 0.5,
                }}
              />
            )}

            <div
              className={`
                relative rounded-2xl overflow-hidden transition-all duration-300
                ${isOpen
                  ? "bg-white/[0.06] border border-white/15"
                  : "bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/10"
                }
              `}
              style={{
                backdropFilter: "blur(20px)",
              }}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center gap-4 p-5 md:p-6 text-left cursor-pointer group/btn"
              >
                {/* Emoji icon */}
                <span
                  className={`text-xl flex-shrink-0 transition-transform duration-300 ${isOpen ? "scale-125" : "group-hover/btn:scale-110"
                    }`}
                >
                  {faq.icon}
                </span>

                {/* Question text */}
                <span
                  className={`font-body text-sm md:text-[15px] leading-snug flex-1 transition-colors duration-300 ${isOpen ? "text-white font-medium" : "text-white/60 group-hover/btn:text-white/90"
                    }`}
                >
                  {faq.q}
                </span>

                {/* Animated chevron */}
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen
                      ? "bg-brand-lime/20 rotate-180"
                      : "bg-white/5 group-hover/btn:bg-white/10"
                    }`}
                >
                  <svg
                    className={`w-4 h-4 transition-colors duration-300 ${isOpen ? "text-brand-lime" : "text-white/30"
                      }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Collapsible answer */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
              >
                <div className="overflow-hidden min-h-0">
                  <div className="px-5 md:px-6 pb-5 md:pb-6 pl-[3.75rem] md:pl-[4.25rem]">
                    <div
                      className="h-px w-full mb-4"
                      style={{
                        background: "linear-gradient(90deg, rgba(192,255,0,0.3), rgba(176,0,255,0.2), transparent)",
                      }}
                    />
                    <p className="font-body text-white/80 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
