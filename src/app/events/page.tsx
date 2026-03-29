import React from 'react';
import NFTCard from '@/components/ui/NFTCard';
import BlockchainTimeline from '@/components/BlockchainTimeline';
import { Cpu, Globe, Rocket, Shield, Heart, Zap } from 'lucide-react';
import Image from 'next/image'; // Added import for Image

export default function EventsPage() {
  return (
    <div className="container mx-auto px-6 py-20 flex flex-col items-center">
      <div className="flex flex-col items-center w-full z-10 relative mt-12 pb-20">
        
        {/* Floating Background Assets */}
        <div className="absolute right-0 -top-10 hidden lg:block w-48 h-48 z-0 pointer-events-none animate-float filter drop-shadow-[0_0_20px_rgba(176,0,255,0.5)]" style={{ animationDelay: '1s', transform: 'rotate(15deg)' }}>
          <Image src="/pixel-diamond.png" alt="Pixel Diamond" fill className="object-contain" />
        </div>
        <div className="absolute left-10 top-1/2 w-32 h-32 hidden lg:block z-0 pointer-events-none animate-float filter drop-shadow-[0_0_20px_rgba(192,255,0,0.5)] transform -rotate-12">
          <Image src="/pixel-coin.png" alt="Pixel Coin" fill className="object-contain" />
        </div>

        <h1 className="font-display text-5xl md:text-7xl text-brand-lime uppercase mb-4 transform -skew-x-6 drop-shadow-[4px_4px_0_#B000FF]">ROADMAP & EVENTS</h1>
        <p className="font-display text-text-primary text-lg tracking-widest uppercase mb-16 acrylic px-6 py-2 border-2 border-white/20 transform rotate-2">
          YOUR JOURNEY THROUGH THE VOID
        </p>
      </div>

      {/* Timeline */}
      <div className="w-full flex flex-col gap-16 mb-32 items-center">
        <h2 className="font-display text-3xl md:text-5xl text-white uppercase drop-shadow-[3px_3px_0_#1A1A1A]">HACKATHON <span className="text-brand-purple">ROADMAP</span></h2>
        <BlockchainTimeline />
      </div>

      {/* Tracks */}
      <div className="w-full flex flex-col items-center mb-12">
        <h2 className="font-display text-3xl md:text-5xl text-white uppercase drop-shadow-[3px_3px_0_#1A1A1A]">HACKATHON <span className="text-brand-lime">THEMES</span></h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mb-24 z-10">
        <NFTCard track="AI & GenAI" rarity="LEGENDARY" icon={Cpu} description="Development of intelligent systems, automation tools, and next-generation AI-based products.">
          <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-grid-line/50"><span className="text-brand-lime">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: HIGH</span></div>
        </NFTCard>

        <NFTCard track="Web3 & Decentralized" rarity="EPIC" icon={Globe} description="Blockchain applications, smart contracts, and decentralized applications.">
          <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-grid-line/50"><span className="text-brand-purple">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: HIGH</span></div>
        </NFTCard>

        <NFTCard track="FinTech & Economy" rarity="RARE" icon={Rocket} description="Digital payments, financial services innovation, and financial inclusion technologies.">
          <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-grid-line/50"><span className="text-white">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: MOD</span></div>
        </NFTCard>

        <NFTCard track="Cybersecurity" rarity="EPIC" icon={Shield} description="Security solutions, privacy platforms, and threat mitigation systems.">
          <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-grid-line/50"><span className="text-brand-purple">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: HIGH</span></div>
        </NFTCard>

        <NFTCard track="SDG & Impact" rarity="RARE" icon={Heart} description="Projects must align with at least one of the 17 United Nations Sustainable Development Goals.">
          <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-grid-line/50"><span className="text-brand-lime">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: MOD</span></div>
        </NFTCard>

        <NFTCard track="Open Innovation" rarity="LEGENDARY" icon={Zap} description="Select any domain or real-world problem but must develop a practical, deployable solution.">
          <div className="font-body text-xs text-text-dim flex justify-between mt-auto pt-4 border-t border-grid-line/50"><span className="text-white">PRIZE POOL: ₹50K+</span><span>DIFFICULTY: MOD</span></div>
        </NFTCard>
      </div>

      {/* Details  */}
      {/* Details  */}
      <div className="flex flex-col gap-16 w-full max-w-4xl mx-auto mb-32 z-10">
        
        {/* Rules */}
        <div>
          <div className="border-b border-grid-line/80 pb-4 flex items-center gap-4 mb-8">
            <div className="w-3 h-3 bg-brand-purple shadow-[0_0_10px_#B000FF]" />
            <h2 className="font-display text-2xl tracking-widest uppercase text-white drop-shadow-[2px_2px_0_#1A1A1A]">HACKATHON RULES</h2>
          </div>
          <div className="bg-void border-2 border-brand-purple p-6 md:p-8 font-body text-sm text-text-dim space-y-6 relative overflow-hidden rounded-2xl transform -rotate-1 shadow-[8px_8px_0_#B000FF]">
            <div className="absolute inset-0 bg-dots opacity-20 mix-blend-overlay pointer-events-none" />
            <p className="relative z-10"><span className="text-white tracking-widest font-bold">{`> TEAM SIZE:`}</span> <br/> 2–4 MEMBERS</p>
            <p className="relative z-10"><span className="text-white tracking-widest font-bold">{`> ELIGIBILITY:`}</span> <br/> OPEN TO STUDENT DEVELOPERS, DESIGNERS, FREELANCERS, AND STARTUP TEAMS</p>
            <p className="relative z-10"><span className="text-brand-lime tracking-widest font-bold">{`> DUALITY AI CHALLENGE:`}</span> <br/> MANDATORY SIGNUP FOR ALL PARTICIPANTS TO BE ELIGIBLE FOR JUDGING</p>
            <p className="relative z-10"><span className="text-white tracking-widest font-bold">{`> SUBMISSION:`}</span> <br/> PROJECTS MUST BE OPEN SOURCE AND ADDRESS A REAL-LIFE PROBLEM WITH PRACTICAL VALUE</p>
          </div>
        </div>

        {/* Prizes */}
        <div>
          <div className="border-b border-grid-line/80 pb-4 flex items-center gap-4 mb-8">
            <div className="w-3 h-3 bg-brand-lime shadow-[0_0_10px_#C0FF00]" />
            <h2 className="font-display text-2xl tracking-widest uppercase text-white drop-shadow-[2px_2px_0_#1A1A1A]">PRIZE POOL (₹ 50,000+)</h2>
          </div>
          <div className="border-2 border-grid-line bg-void p-6 md:p-8 font-body text-sm relative group hover:border-brand-lime transition-colors duration-500 rounded-2xl shadow-[4px_4px_0_#1A1A1A]">
            <div className="absolute inset-0 scanlines opacity-10 pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex justify-between items-center pb-6 border-b border-grid-line/50">
                <span className="text-white font-bold flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 drop-shadow-[1px_1px_0_#C0FF00]"><span className="text-xl">🏆</span> WINNER</span>
                <span className="text-brand-lime font-display text-3xl drop-shadow-[2px_2px_0_#1A1A1A]">₹20,000</span>
              </div>
              <div className="flex justify-between items-center pb-6 border-b border-grid-line/50">
                <span className="text-text-primary flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3"><span className="text-xl">🥈</span> 1ST RUNNER-UP</span>
                <span className="text-white font-display text-2xl">₹15,000</span>
              </div>
              <div className="flex justify-between items-center pb-6 border-b border-grid-line/50">
                <span className="text-brand-purple flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 drop-shadow-[1px_1px_0_#FFF]"><span className="text-xl">🥉</span> 2ND RUNNER-UP</span>
                <span className="text-white font-display text-2xl">₹10,000</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-text-dim flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3"><span className="text-xl">📜</span> ALL PARTICIPANTS</span>
                <span className="text-brand-lime font-bold text-right tracking-widest text-xs sm:text-sm">CERTIFICATES & SWAGS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
