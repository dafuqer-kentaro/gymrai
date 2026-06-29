'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function LandingPage() {
  useEffect(() => {
    // Micro-interaction for buttons
    const buttons = document.querySelectorAll('button');
    const handleMouseDown = (e: Event) => (e.currentTarget as HTMLElement).classList.add('scale-95');
    const handleMouseUp = (e: Event) => (e.currentTarget as HTMLElement).classList.remove('scale-95');
    
    buttons.forEach(button => {
      button.addEventListener('mousedown', handleMouseDown);
      button.addEventListener('mouseup', handleMouseUp);
      button.addEventListener('mouseleave', handleMouseUp);
    });

    // Intersection observer for fade-in animations
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100');
          entry.target.classList.remove('translate-y-10', 'opacity-0');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.glass-card').forEach(card => {
      card.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
      observer.observe(card);
    });

    return () => {
      buttons.forEach(button => {
        button.removeEventListener('mousedown', handleMouseDown);
        button.removeEventListener('mouseup', handleMouseUp);
        button.removeEventListener('mouseleave', handleMouseUp);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <main className="font-body-md text-body-md overflow-x-hidden">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-white/10">
        <div className="flex justify-between items-center max-w-container-max mx-auto px-gutter py-md">
          <div className="font-display-lg text-[32px] text-primary-fixed uppercase tracking-tighter">GYMRAI</div>
          <div className="hidden md:flex items-center space-x-lg">
            <a className="text-primary-fixed border-b-2 border-primary-fixed pb-1 font-label-md text-label-md uppercase tracking-widest" href="#features">Features</a>
            <a className="text-tertiary font-label-md text-label-md uppercase tracking-widest hover:text-primary-fixed transition-colors duration-300" href="#pricing">Pricing</a>
          </div>
          <Link href="/login">
            <button className="bg-primary-fixed text-on-primary-fixed px-md py-sm font-label-md text-label-md uppercase tracking-widest hover:scale-95 transition-transform duration-200">
              GET STARTED
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 hero-gradient z-10"></div>
          <img alt="Athlete in high intensity training" className="w-full h-full object-cover grayscale opacity-60" src="/hero-bg.png" />
        </div>
        <div className="relative z-20 max-w-container-max mx-auto px-gutter text-center">
          <h1 className="font-display-lg text-[84px] md:text-[120px] leading-tight text-white uppercase mb-md drop-shadow-2xl">
            EVOLVE BEYOND <span className="text-primary-fixed">LIMITS</span>
          </h1>
          <p className="font-body-lg text-body-lg text-secondary-fixed-dim max-w-2xl mx-auto mb-lg">
            The first AI-native gym ecosystem for high-performance athletes. Precision data, kinetic engineering, and neural-mapped progress.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-md">
            <Link href="/login">
              <button className="group relative flex items-center gap-sm bg-primary-fixed text-on-primary-fixed px-lg py-md font-label-md text-label-md uppercase tracking-widest neon-glow hover:neon-glow-strong transition-all">
                START YOUR EVOLUTION
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </Link>
            <button className="border border-white/20 text-white px-lg py-md font-label-md text-label-md uppercase tracking-widest hover:bg-white/5 transition-all">
              VIEW PLATFORM
            </button>
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-md left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-xs">
          <span className="text-label-sm font-label-sm uppercase tracking-[0.3em] text-secondary-fixed-dim opacity-50">Scroll</span>
          <span className="material-symbols-outlined text-primary-fixed">expand_more</span>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-xl bg-background scroll-mt-[100px]">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <span className="text-primary-fixed font-label-md text-label-md uppercase tracking-[0.4em] mb-sm block">COGNITIVE KINETICS</span>
            <h2 className="font-headline-xl text-headline-xl uppercase">ENGINEERED FOR POWER</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {/* Feature 1 */}
            <div className="glass-card p-lg group hover:border-primary-fixed/30 transition-all duration-500">
              <div className="w-16 h-16 rounded-full bg-primary-fixed/10 flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary-fixed text-[32px]" style={{fontVariationSettings: "'FILL' 1"}}>neurology</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg uppercase mb-sm">AI TRAINER AEGIS</h3>
              <p className="text-secondary-fixed-dim font-body-md text-body-md leading-relaxed">
                Neural-mapped coaching that adjusts your intensity in real-time based on physiological telemetry and biometric feedback.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="glass-card p-lg group hover:border-primary-fixed/30 transition-all duration-500">
              <div className="w-16 h-16 rounded-full bg-primary-fixed/10 flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary-fixed text-[32px]" style={{fontVariationSettings: "'FILL' 1"}}>nutrition</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg uppercase mb-sm">PRECISION MACROS</h3>
              <p className="text-secondary-fixed-dim font-body-md text-body-md leading-relaxed">
                Automated nutritional architecture scaled to your metabolic output and recovery cycles. Fuel precisely, perform flawlessly.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="glass-card p-lg group hover:border-primary-fixed/30 transition-all duration-500">
              <div className="w-16 h-16 rounded-full bg-primary-fixed/10 flex items-center justify-center mb-md group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary-fixed text-[32px]" style={{fontVariationSettings: "'FILL' 1"}}>exercise</span>
              </div>
              <h3 className="font-headline-lg text-headline-lg uppercase mb-sm">DYNAMIC WORKOUTS</h3>
              <p className="text-secondary-fixed-dim font-body-md text-body-md leading-relaxed">
                Ever-evolving training blocks that eliminate plateaus. Your routines grow as you do, powered by predictive analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-xl bg-surface-container-lowest overflow-hidden">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <h2 className="font-display-lg text-[48px] md:text-[64px] uppercase mb-md">THE HUB OF <span className="text-primary-fixed">DOMINANCE</span></h2>
            <p className="text-secondary-fixed-dim max-w-[36rem] mx-auto">Access elite metrics and control your entire athletic ecosystem from a single, glassmorphic command center.</p>
          </div>
          <div className="relative group">
            {/* Decorative Glows */}
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary-fixed/10 blur-[100px] rounded-full"></div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary-fixed/10 blur-[100px] rounded-full"></div>
            <div className="glass-card rounded-xl p-xs md:p-base overflow-hidden border-white/10 relative z-10">
              <img alt="Dashboard interface" className="w-full h-auto rounded-lg shadow-2xl" src="/dashboard-showcase.png" />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-lg border-y border-white/5 bg-background">
        <div className="max-w-container-max mx-auto px-gutter">
          <p className="text-center font-label-sm text-label-sm uppercase tracking-[0.5em] text-secondary-fixed-dim mb-lg opacity-60">TRUSTED BY THE ELITE 1%</p>
          <div className="flex flex-wrap justify-center items-center gap-xl md:gap-[120px] opacity-40 grayscale">
            <div className="text-headline-lg uppercase font-bold tracking-tighter">VANGUARD</div>
            <div className="text-headline-lg uppercase font-bold tracking-tighter">TITAN PREP</div>
            <div className="text-headline-lg uppercase font-bold tracking-tighter">OXYGEN</div>
            <div className="text-headline-lg uppercase font-bold tracking-tighter">IRON CORE</div>
            <div className="text-headline-lg uppercase font-bold tracking-tighter">APEX PERF</div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-xl relative scroll-mt-[100px]">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <h2 className="font-headline-xl text-headline-xl uppercase mb-sm">SELECT YOUR TIER</h2>
            <p className="text-secondary-fixed-dim">Investment in performance is an investment in results.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {/* Basic */}
            <div className="glass-card p-[32px] flex flex-col">
              <span className="font-label-md text-label-md uppercase tracking-widest text-secondary-fixed-dim mb-sm">BASIC</span>
              <div className="flex items-baseline gap-xs mb-md">
                <span className="font-display-lg text-[48px]">$49</span>
                <span className="text-secondary-fixed-dim">/MO</span>
              </div>
              <ul className="space-y-sm mb-md flex-grow">
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed">check_circle</span> 500+ DYNAMIC WORKOUTS</li>
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed">check_circle</span> BASIC ANALYTICS</li>
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed">check_circle</span> MOBILE ACCESS</li>
              </ul>
              <button className="w-full py-sm border border-white/20 uppercase font-label-md text-label-md hover:bg-white/5 transition-all">SELECT PLAN</button>
            </div>
            {/* Elite (Recommended) */}
            <div className="glass-card p-[32px] flex flex-col border-primary-fixed/40 relative transform md:-translate-y-base bg-white/5">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-fixed text-on-primary-fixed px-md py-xs font-label-sm text-label-sm uppercase tracking-widest font-bold">MOST EVOLVED</div>
              <span className="font-label-md text-label-md uppercase tracking-widest text-primary-fixed mb-sm">ELITE</span>
              <div className="flex items-baseline gap-xs mb-md">
                <span className="font-display-lg text-[48px]">$129</span>
                <span className="text-secondary-fixed-dim">/MO</span>
              </div>
              <ul className="space-y-sm mb-md flex-grow">
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span> AI TRAINER AEGIS PRO</li>
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span> BIOMETRIC SYNC</li>
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span> PERSONAL COACHING</li>
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span> NUTRITION OPTIMIZER</li>
              </ul>
              <button className="w-full py-sm bg-primary-fixed text-on-primary-fixed uppercase font-label-md text-label-md neon-glow hover:neon-glow-strong hover:bg-white hover:text-black hover:scale-[1.03] transition-all font-bold">GO ELITE</button>
            </div>
            {/* Pro */}
            <div className="glass-card p-[32px] flex flex-col">
              <span className="font-label-md text-label-md uppercase tracking-widest text-secondary-fixed-dim mb-sm">PRO</span>
              <div className="flex items-baseline gap-xs mb-md">
                <span className="font-display-lg text-[48px]">$89</span>
                <span className="text-secondary-fixed-dim">/MO</span>
              </div>
              <ul className="space-y-sm mb-md flex-grow">
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed">check_circle</span> FULL ACCESS LIBRARY</li>
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed">check_circle</span> NUTRITION TRACKER</li>
                <li className="flex items-center gap-sm font-label-md text-label-md"><span className="material-symbols-outlined text-primary-fixed">check_circle</span> PERFORMANCE STATS</li>
              </ul>
              <button className="w-full py-sm border border-white/20 uppercase font-label-md text-label-md hover:bg-white/5 transition-all">SELECT PLAN</button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-xl relative overflow-hidden bg-primary-fixed">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="grid grid-cols-6 h-full">
            <div className="border-r border-black/20"></div>
            <div className="border-r border-black/20"></div>
            <div className="border-r border-black/20"></div>
            <div className="border-r border-black/20"></div>
            <div className="border-r border-black/20"></div>
            <div></div>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-gutter text-center relative z-10">
          <h2 className="font-display-lg text-[64px] md:text-[96px] text-on-primary-fixed uppercase mb-md tracking-tighter">READY TO JOIN THE 1%?</h2>
          <p className="font-body-lg text-on-primary-fixed/80 max-w-2xl mx-auto mb-lg text-[22px]">
            Stop guessing. Start evolving. Join the global ranks of high-performance athletes powered by GYMRAI.
          </p>
          <Link href="/login">
            <button className="bg-black text-primary-fixed px-xl py-lg font-headline-lg text-headline-lg uppercase hover:scale-105 transition-transform duration-300 shadow-2xl">
              START YOUR EVOLUTION NOW
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-white/5">
        <div className="max-w-container-max mx-auto px-gutter py-xl grid grid-cols-1 md:grid-cols-4 gap-lg">
          <div className="md:col-span-1">
            <div className="font-headline-xl text-headline-xl text-primary-fixed uppercase mb-md">GYMRAI</div>
            <p className="text-secondary-fixed-dim font-body-md text-body-md opacity-60">The apex of digital fitness engineering. Precision through data. Power through AI.</p>
          </div>
          <div className="flex flex-col gap-sm">
            <h4 className="text-white font-label-md text-label-md uppercase tracking-widest mb-sm">Platform</h4>
            <Link className="text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest hover:text-tertiary transition-colors" href="#">Features</Link>
            <Link className="text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest hover:text-tertiary transition-colors" href="#">Pricing</Link>
            <Link className="text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest hover:text-tertiary transition-colors" href="#">Research</Link>
          </div>
          <div className="flex flex-col gap-sm">
            <h4 className="text-white font-label-md text-label-md uppercase tracking-widest mb-sm">Connect</h4>
            <Link className="text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest hover:text-tertiary transition-colors" href="#">Instagram</Link>
            <Link className="text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest hover:text-tertiary transition-colors" href="#">YouTube</Link>
            <Link className="text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest hover:text-tertiary transition-colors" href="#">Contact</Link>
          </div>
          <div className="flex flex-col gap-sm">
            <h4 className="text-white font-label-md text-label-md uppercase tracking-widest mb-sm">Legal</h4>
            <Link className="text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest hover:text-tertiary transition-colors" href="#">Privacy Policy</Link>
            <Link className="text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest hover:text-tertiary transition-colors" href="#">Terms of Service</Link>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-gutter py-md border-t border-white/5 flex justify-between items-center text-secondary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest opacity-50">
          <div>© 2024 GYMRAI. PRECISION THROUGH DATA.</div>
          <div className="flex gap-md">
            <span>SYSTEM STATUS: OPTIMAL</span>
            <span>NEURAL ENGINE: v4.2</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
