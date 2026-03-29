"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import GlowButton from '@/components/ui/GlowButton';
import DualityModal from '@/components/DualityModal';
import Marquee from '@/components/Marquee';
import { useDualityTask } from '@/lib/useDualityTask';

export default function Home() {
  const { taskCompleted, markCompleted, isMounted } = useDualityTask();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col items-center w-full overflow-x-hidden">
      
      {/* Floating background decorators */}
      <div className="fixed top-20 right-10 w-32 h-32 md:w-64 md:h-64 bg-brand-lime rounded-full mix-blend-screen opacity-10 blur-3xl animate-float pointer-events-none" />
      <div className="fixed bottom-40 left-10 w-48 h-48 md:w-80 md:h-80 bg-brand-purple rounded-full mix-blend-screen opacity-10 blur-3xl animate-float pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="fixed top-1/4 left-10 w-16 h-16 border-4 border-dashed border-brand-lime animate-spin-slow z-0 pointer-events-none rounded-lg" />
      <div className="fixed top-2/3 right-1/4 w-20 h-20 bg-brand-purple/20 border-2 border-brand-purple animate-float z-0 pointer-events-none" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}} />

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center relative mt-12 z-10 w-full">
        {/* Pixel Statue */}
        <div className="absolute right-0 top-0 lg:right-20 lg:-top-10 hidden md:block w-72 h-72 lg:w-[400px] lg:h-[400px] z-20 pointer-events-none animate-float hover:scale-105 transition-transform duration-500">
          <Image src="/pixel-statue.png" alt="Pixel Statue" fill className="object-contain" priority />
        </div>
        
        {/* Pixel Coin */}
        <div className="absolute left-0 lg:left-10 top-1/3 w-32 h-32 lg:w-48 lg:h-48 z-10 pointer-events-none animate-float filter drop-shadow-[0_0_20px_rgba(192,255,0,0.5)]" style={{ animationDelay: '1s' }}>
          <Image src="/pixel-coin.png" alt="Pixel Coin" fill className="object-contain" priority />
        </div>

        <div className="font-body text-brand-lime tracking-[0.2em] mb-4 text-sm sm:text-base font-bold bg-grid-line px-4 py-2 border-2 border-brand-lime/20 shadow-[4px_4px_0_#B000FF] transform -rotate-3 hover:translate-x-2 transition-transform">
          16 & 17 APR 2026
        </div>

        <h1 className="font-display text-7xl sm:text-8xl md:text-9xl text-brand-lime leading-[0.8] mb-6 drop-shadow-[5px_5px_0_#B000FF] uppercase relative z-10 flex flex-col items-center w-full transform -skew-x-6">
          <span>NEXIFY</span>
          <span className="text-white drop-shadow-[5px_5px_0_#1A1A1A] z-20">'26</span>
        </h1>
        
        <p className="font-display text-text-primary text-lg sm:text-xl tracking-widest mb-16 uppercase relative z-30 acrylic px-6 py-2 border-2 border-white/20 transform rotate-2">
          MINT. YOUR. FUTURE.
        </p>

        <div className="acrylic-purple p-8 md:px-16 md:py-6 funky-skew z-30 relative flex gap-12 md:gap-24 font-display text-2xl sm:text-4xl text-brand-lime hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(176,0,255,0.4)] transition-all duration-300">
          <div className="flex flex-col items-center">
            <span className="text-white drop-shadow-[2px_2px_0_#B000FF]">24</span>
            <span className="text-xs sm:text-sm text-text-dim tracking-widest mt-2 uppercase">HOURS</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-white drop-shadow-[2px_2px_0_#B000FF]">50K</span>
            <span className="text-xs sm:text-sm text-text-dim tracking-widest mt-2 uppercase">PRIZEPOOL</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-6 py-20 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16 max-w-5xl justify-center text-center md:text-left z-10 w-full relative">
        <div className="absolute right-0 -top-10 text-brand-lime/10 font-display text-9xl pointer-events-none">X</div>
        <div className="flex-shrink-0 animate-float acrylic-lime p-8 md:p-12 shadow-[12px_12px_0_#B000FF] relative z-10 border-4 border-brand-lime transform rotate-3">
          <div className="font-display text-8xl text-brand-lime leading-none drop-shadow-[4px_4px_0_#1A1A1A]">?</div>
        </div>
        <div className="acrylic p-8 md:p-12 rounded-[2rem] border-l-[8px] border-brand-purple relative z-10 hover:shadow-[0_0_30px_rgba(176,0,255,0.2)] transition-shadow">
          <div className="absolute -top-4 -left-4 w-8 h-8 bg-brand-lime animate-spin-slow rounded-md shadow-[0_0_15px_#C0FF00]" />
          <h2 className="font-display text-3xl md:text-4xl mb-6 uppercase text-white tracking-wide">WHAT IS <span className="text-brand-purple drop-shadow-[2px_2px_0_#C0FF00]">NEXIFY'26?</span></h2>
          <p className="font-body text-text-dim text-lg leading-relaxed max-w-2xl">
            A flagship national-level hackathon organized by <span className="text-white font-bold">ALTA School of Technology</span> in association with <span className="text-brand-lime font-bold">Sushant University, Gurgaon</span>. Powered by <span className="text-brand-purple font-bold">Zenith</span>, in collaboration with <span className="text-white font-bold">GDG Ranchi</span> & <span className="text-brand-lime font-bold">Altrix Club</span>.
            <br/><br/>
            It is a 24-hour innovation platform where participants transform ideas into market-ready products and real-world solutions under expert mentorship. 
          </p>
        </div>
      </section>

      <div className="w-full relative z-20 transform -rotate-2 hover:rotate-1 transition-transform duration-500 scale-105 my-12">
        <Marquee />
      </div>

      {/* Prize Pool Section */}
      <section className="container mx-auto px-6 py-32 flex flex-col items-center w-full z-10 relative">
        <div className="absolute left-0 -top-20 hidden lg:block w-80 h-80 z-0 pointer-events-none">
          <Image src="/pixel-cube.png" alt="Pixel Cube" fill className="object-contain animate-float" />
        </div>
        <div className="absolute right-0 -top-10 hidden lg:block w-48 h-48 z-0 pointer-events-none animate-float filter drop-shadow-[0_0_20px_rgba(176,0,255,0.5)]" style={{ animationDelay: '2s' }}>
          <Image src="/pixel-diamond.png" alt="Pixel Diamond" fill className="object-contain" />
        </div>
        <div className="absolute right-10 -bottom-10 hidden lg:block w-32 h-32 z-0 opacity-60 bg-brand-lime rounded-full mix-blend-overlay blur-xl" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 w-full max-w-5xl text-center z-10 acrylic-lime p-12 rounded-[3rem] border-2 border-brand-lime/50 shadow-[0_0_50px_rgba(192,255,0,0.1)]">
          <div className="flex flex-col items-center border-b-2 border-dashed border-grid-line pb-8 md:border-b-0 md:pb-0">
            <span className="font-body text-text-dim text-sm md:text-base uppercase tracking-widest mb-4">TITLE <span className="text-white font-bold">WINNER</span></span>
            <span className="font-display text-5xl md:text-6xl text-brand-purple drop-shadow-[4px_4px_0_#C0FF00]">20,000 INR</span>
          </div>
          <div className="flex flex-col items-center border-b-2 border-dashed border-grid-line pb-8 md:border-b-0 md:pb-0 relative transform scale-110">
            <div className="absolute -top-10 -right-4 w-12 h-12 bg-white rounded-full mix-blend-overlay shadow-[0_0_30px_#FFF] animate-pulse" />
            <span className="font-body text-text-dim text-sm md:text-base uppercase tracking-widest mb-4">FIRST <span className="text-white font-bold">RUNNERS UP</span></span>
            <span className="font-display text-4xl md:text-5xl text-brand-lime drop-shadow-[4px_4px_0_#B000FF] relative z-10">15,000 INR</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-body text-text-dim text-sm md:text-base uppercase tracking-widest mb-4">SECOND <span className="text-white font-bold">RUNNERS UP</span></span>
            <span className="font-display text-4xl md:text-5xl text-[#F4F4F5] drop-shadow-[3px_3px_0_#B000FF]">10,000 INR</span>
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section className="container mx-auto px-6 py-20 flex flex-col items-center text-center z-10 bg-[radial-gradient(ellipse_at_center,_var(--color-grid-line)_0%,_transparent_70%)] w-full relative">
        <div className="absolute left-10 md:left-20 top-1/4 hidden lg:block w-48 h-48 z-0 pointer-events-none animate-float transform -rotate-12 filter drop-shadow-[0_0_20px_rgba(176,0,255,0.5)]" style={{ animationDelay: '1.5s' }}>
          <Image src="/pixel-floppy.png" alt="Pixel Floppy" fill className="object-contain" />
        </div>
        
        <a 
          href="https://unstop.com/hackathons/nexify26-school-of-engineering-and-technology-sushant-university-gurgaon-1666023"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand-purple text-white font-display text-xl md:text-2xl uppercase px-12 py-3 transform -skew-x-[20deg] mb-10 shadow-[8px_8px_0_#C0FF00] border border-white/20 hover:scale-105 transition-transform cursor-pointer block drop-shadow-[2px_2px_0_#1A1A1A]"
        >
          REGISTER FOR FREE
        </a>
        <p className="font-display text-xl md:text-2xl text-text-primary mb-4 uppercase tracking-wider">REGISTRATION DEADLINE</p>
        <p className="font-display text-4xl md:text-6xl text-white mb-20 uppercase tracking-widest bg-void/50 px-6 py-2 rounded-full border border-white/10">APRIL 08<sup className="text-2xl md:text-4xl text-brand-lime">TH</sup></p>

        {!isMounted ? (
          <div className="h-[70px] w-72 bg-grid-line animate-pulse border-2 border-dashed border-text-dim/50 rounded-2xl" />
        ) : !taskCompleted ? (
          <div className="flex flex-col items-center gap-8 acrylic-purple p-10 shadow-[8px_8px_0_#C0FF00] rounded-3xl relative overflow-hidden border-2 border-brand-purple transform -rotate-1 max-w-2xl">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-lime rounded-full mix-blend-screen shadow-[0_0_50px_#C0FF00] animate-pulse blur-xl" />
            <h3 className="font-display text-white mb-2 text-2xl relative z-10 drop-shadow-[2px_2px_0_#B000FF] uppercase tracking-widest">DUALITY AI TRACK SIGNUP</h3>
            <p className="font-body text-text-primary max-w-sm mb-4 leading-relaxed bg-void/50 p-4 rounded-xl">Complete the Proof of Intellect task to unlock the Duality AI Challenge Track registration instructions.</p>
            <GlowButton onClick={() => setIsModalOpen(true)}>
              BEGIN DUALITY TASK
            </GlowButton>
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom-4 duration-700 text-left p-8 z-20 acrylic-lime rounded-3xl border-4 border-brand-lime max-w-3xl w-full mx-auto relative overflow-hidden shadow-[8px_8px_0_#C0FF00] transform rotate-1">
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-purple rounded-full opacity-20 blur-3xl pointer-events-none" />
             <h2 className="font-display text-3xl font-bold text-white mb-6 drop-shadow-[3px_3px_0_#B000FF]">DUALITY AI TRACK SIGNUP</h2>
             
             <div className="prose prose-invert max-w-none font-body text-sm md:text-base space-y-4">
               <p className="text-lg">Hey everyone! 👋🏻✨</p>
               <p className="font-bold text-brand-purple text-xl drop-shadow-[1px_1px_0_#fff] bg-white px-4 py-2 inline-block rounded-xl transform -skew-x-6">Duality AI Track – Important Update</p>
               <p className="text-white leading-relaxed text-lg">To remain eligible for exclusive goodies & benefits 🎁, all participants must complete the Duality AI signup.</p>
               <p className="bg-void p-4 rounded-xl border border-brand-lime text-brand-lime shadow-[4px_4px_0_#1A1A1A]">➡️ <span className="text-white">Team leaders</span>, please ensure every team member signs up individually and submits the form.</p>
               
               <p className="mt-8 text-white font-bold text-2xl drop-shadow-[2px_2px_0_#B000FF] border-b-2 border-dashed border-white/20 pb-2 inline-block">✅ Task: Duality AI Challenge Track Signup</p>
               
               <div className="bg-[#050508] p-6 border-l-8 border-brand-lime rounded-lg space-y-6 shadow-[8px_8px_0_#B000FF] mt-6">
                 <div>
                   <p className="mb-2 font-display text-xl text-white tracking-widest">1️⃣ SIGN UP HERE:</p>
                   <a href="https://falcon.duality.ai/auth/sign-up?utm_source=hackathon&utm_medium=instructions&utm_campaign=Nexify" target="_blank" rel="noopener noreferrer" className="text-brand-lime font-bold hover:text-white transition-colors break-all border-b border-brand-lime/50 pb-1">https://falcon.duality.ai/auth/sign-up?utm_source=hackathon&utm_medium=instructions&utm_campaign=Nexify</a>
                 </div>
                 <div className="border-t border-grid-line/80 pt-6">
                   <p className="font-display text-xl text-white tracking-widest">2️⃣ TAKE A SCREENSHOT OF YOUR SIGNUP CONFIRMATION</p>
                 </div>
                 <div className="border-t border-grid-line/80 pt-6">
                   <p className="mb-2 font-display text-xl text-white tracking-widest">3️⃣ SUBMIT IT HERE:</p>
                   <a href="https://forms.gle/geLTvrMi7koV5Cgs6" target="_blank" rel="noopener noreferrer" className="text-[#00F5FF] font-bold hover:text-white transition-colors break-all border-b border-[#00F5FF]/50 pb-1">https://forms.gle/geLTvrMi7koV5Cgs6</a>
                 </div>
               </div>
               
               <p className="text-xs text-text-dim mt-8 uppercase tracking-widest text-center">Please complete this at the earliest to avoid missing out.</p>
             </div>
          </div>
        )}
      </section>

      {/* Venue */}
      <section className="container mx-auto px-6 py-24 w-full z-10 flex flex-col items-center text-center">
        <h2 className="font-display text-2xl md:text-3xl text-brand-lime mb-8 uppercase tracking-widest bg-grid-line px-6 py-2 rounded-xl shadow-[4px_4px_0_#B000FF] border-2 border-brand-purple transform rotate-2">HACKATHON VENUE</h2>
        <div className="acrylic overflow-hidden rounded-[2rem] border-[6px] border-brand-lime w-full max-w-4xl py-20 px-6 shadow-[0_20px_50px_rgba(192,255,0,0.1)] relative group">
          <div className="absolute top-4 right-4 w-4 h-4 rounded-full bg-brand-purple group-hover:animate-ping" />
          <div className="absolute bottom-4 left-4 w-4 h-4 rounded-full bg-brand-lime" />
          <h3 className="font-display text-3xl sm:text-4xl md:text-6xl text-white mb-6 uppercase break-words tracking-wide drop-shadow-[3px_3px_0_#1A1A1A]">SUSHANT UNIVERSITY</h3>
          <p className="font-display text-lg md:text-2xl text-brand-purple uppercase tracking-widest bg-white/10 px-6 py-1 inline-block rounded-full">GURGAON, HARYANA</p>
        </div>
      </section>

      {/* Memories Section */}
      <section className="py-20 flex flex-col items-center w-full z-10 overflow-hidden relative">
        <h2 className="font-display text-2xl md:text-4xl uppercase text-white tracking-widest mb-16 text-center z-10 bg-void/50 px-8 py-4 backdrop-blur-md rounded-full border border-white/10">
          GLIMPSE INTO THE <span className="relative inline-block text-brand-lime">MEMORIES<svg className="absolute -inset-2 w-[120%] h-[150%] -z-10" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M5,20 Q50,0 95,20 Q50,40 5,20" fill="none" stroke="#C0FF00" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg></span> WE HAVE CREATED.
        </h2>
        
        <div className="w-[110%] h-48 md:h-64 acrylic border-y-4 border-dashed border-brand-lime transform rotate-[3deg] flex items-center justify-center relative shadow-[0_0_50px_rgba(192,255,0,0.2)]">
           <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" />
           <span className="font-display text-white tracking-[0.5em] md:text-xl relative z-10 acrylic-purple px-6 py-4 rounded-2xl transform -rotate-3 border-2 border-brand-purple shadow-[4px_4px_0_#1A1A1A]">[ FILM STRIP / IMAGES REDACTED ]</span>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-6 py-32 flex flex-col md:flex-row items-center justify-center gap-16 w-full z-10">
        <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] flex-shrink-0 hover:scale-105 transition-transform duration-500 animate-float pointer-events-none">
          <Image src="/retro-pc.png" alt="Retro PC" fill className="object-contain" />
        </div>
        <div className="flex flex-col w-full max-w-xl text-center md:text-right relative">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-purple rounded-full blur-3xl opacity-30" />
          <h2 className="font-display text-3xl md:text-5xl uppercase text-white mb-12 drop-shadow-[2px_2px_0_#1A1A1A]">FREQUENTLY ASKED <br/><span className="text-brand-purple bg-white px-2">QUESTIONS</span></h2>
          <div className="space-y-4 font-display text-sm md:text-base uppercase tracking-widest flex flex-col md:items-end w-full">
            <div className="md:text-right w-full acrylic-purple p-6 rounded-2xl border-2 border-brand-purple/50 hover:-translate-x-2 transition-transform cursor-pointer shadow-[4px_4px_0_rgba(176,0,255,0.3)]">
              <span className="text-brand-lime">WHAT IS NEXIFY'26?</span>
              <p className="font-body text-text-primary text-xs mt-3 normal-case tracking-normal leading-relaxed">Nexify or design-hackathon, is an event where you're asked to design a solution for a given problem within the given 24 hours. Code is involved.</p>
            </div>
            <div className="w-full acrylic p-6 rounded-2xl border-2 border-grid-line/50 hover:border-brand-lime transition-all cursor-pointer">WHAT IS THE TEAM SIZE?</div>
            <div className="w-full acrylic p-6 rounded-2xl border-2 border-grid-line/50 hover:border-brand-lime transition-all cursor-pointer">WHAT IS EXPECTED TO BE BUILT?</div>
            <div className="w-full acrylic p-6 rounded-2xl border-2 border-grid-line/50 hover:border-brand-lime transition-all cursor-pointer">HOW CAN I GET SHORTLISTED?</div>
            <div className="w-full acrylic p-6 rounded-2xl border-2 border-grid-line/50 hover:border-brand-lime transition-all cursor-pointer">IS THERE A REGISTRATION FEE?</div>
          </div>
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
