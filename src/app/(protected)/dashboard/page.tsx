'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

export default function DashboardPage() {
  const { profile } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger animations slightly after mount
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Safe fallbacks while profile loads
  const dailyIntake = profile?.dailyIntake || { calories: 0, protein: 0, carbs: 0, fat: 0 };
  const targets = profile?.macroTargets || { calories: 2800, protein: 182, carbs: 250, fat: 85 };
  const metrics = profile?.metrics || { waterIntakeLiters: 0, sleepHours: 0, powerOutput: 0, restingHeartRate: 0 };

  // Calculate percentages safely (avoid divide by zero)
  const calcPercent = (current: number, target: number) => target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
  const getOffset = (percent: number, radius: number) => {
    const circumference = radius * 2 * Math.PI;
    return mounted ? circumference - (percent / 100 * circumference) : circumference;
  };

  const proPercent = calcPercent(dailyIntake.protein, targets.protein);
  const calPercent = calcPercent(dailyIntake.calories, targets.calories);
  const carbPercent = calcPercent(dailyIntake.carbs, targets.carbs);
  const fatPercent = calcPercent(dailyIntake.fat, targets.fat);

  return (
    <div className="p-md space-y-md animate-fade-in-up">
      {/* Bento Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md h-auto">
        
        {/* START TRAINING HERO */}
        <div className="col-span-1 lg:col-span-8 relative overflow-hidden rounded-xl glass-card group cursor-pointer" style={{ minHeight: '380px' }}>
          <img 
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40 group-hover:scale-105 transition-transform duration-700" 
            src="/dashboard-hero.png"
            alt="Gym interior"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          <div className="absolute inset-0 p-lg flex flex-col justify-end">
            <span className="inline-block px-sm py-xs bg-primary-fixed/20 text-primary-fixed font-label-md text-[12px] uppercase tracking-widest rounded-full mb-sm w-fit">
              Next Session • 14:00
            </span>
            <h2 className="font-display-lg text-[40px] md:text-[64px] text-white uppercase leading-none tracking-tighter">
              HYPERTROPHY<br/><span className="text-primary-fixed">CHEST & BACK</span>
            </h2>
            <div className="flex flex-wrap items-center gap-lg mt-md">
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-secondary-fixed-dim">timer</span>
                <span className="font-body-md text-body-md text-on-surface">75 Min</span>
              </div>
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-secondary-fixed-dim">bolt</span>
                <span className="font-body-md text-body-md text-on-surface">850 kCal Est.</span>
              </div>
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-secondary-fixed-dim">format_list_bulleted</span>
                <span className="font-body-md text-body-md text-on-surface">9 Exercises</span>
              </div>
            </div>
          </div>
          <button className="absolute top-lg right-lg w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center group-hover:scale-110 transition-transform neon-glow">
            <span className="material-symbols-outlined text-black text-3xl font-bold">play_arrow</span>
          </button>
        </div>

        {/* AI COACH AEGIS */}
        <div className="col-span-1 lg:col-span-4 glass-card rounded-xl p-md flex flex-col border-primary-fixed/5" style={{ minHeight: '380px' }}>
          <div className="flex items-center gap-sm mb-md">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-fixed to-on-primary-container flex items-center justify-center animate-pulse">
              <span className="material-symbols-outlined text-black font-bold">psychology</span>
            </div>
            <div>
              <h3 className="font-headline-lg text-body-lg text-primary-fixed uppercase tracking-tight">Coach Aegis</h3>
              <p className="font-label-sm text-[10px] text-secondary-fixed-dim uppercase">AI Training Intelligence</p>
            </div>
          </div>
          <div className="flex-1 bg-surface-container-lowest/50 rounded-lg p-sm mb-md overflow-y-auto">
            <p className="font-body-md text-body-md text-on-surface mb-sm">
              &quot;Your central nervous system recovery is at 94%. Today is the perfect window for a high-intensity session. Ready to push the boundaries, {profile?.displayName?.split(' ')[0] || 'Alex'}?&quot;
            </p>
            <div className="flex gap-xs">
              <span className="px-xs py-[2px] bg-surface-bright/20 rounded border border-outline-variant/20 text-[10px] uppercase text-secondary-fixed-dim">Chest Day</span>
              <span className="px-xs py-[2px] bg-surface-bright/20 rounded border border-outline-variant/20 text-[10px] uppercase text-secondary-fixed-dim">Volume Boost</span>
            </div>
          </div>
          <div className="relative mt-auto">
            <input 
              className="w-full bg-surface-container-high rounded-full border-0 py-sm pl-md pr-12 text-body-md focus:ring-1 focus:ring-primary-fixed transition-all placeholder:text-on-tertiary-container" 
              placeholder="Ask Aegis..." 
              type="text" 
            />
            <button className="absolute right-xs top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary-fixed/20 text-primary-fixed flex items-center justify-center hover:bg-primary-fixed hover:text-black transition-all">
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>

        {/* NUTRITION HUB */}
        <div className="col-span-1 lg:col-span-12 glass-card rounded-xl p-lg grid grid-cols-1 md:grid-cols-12 gap-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary-fixed/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="md:col-span-4 flex flex-col justify-center relative z-10">
            <h3 className="font-display-lg text-headline-lg text-white uppercase mb-xs leading-none">Fuel Efficiency</h3>
            <p className="font-body-md text-body-md text-secondary-fixed-dim max-w-[280px] mb-md">Optimal nutrient timing based on your 14:00 workout schedule.</p>
            <div className="space-y-sm">
              <div className="flex justify-between items-center py-xs border-b border-outline-variant/10">
                <span className="font-label-md text-secondary-fixed-dim uppercase">Status</span>
                <span className="text-primary-fixed font-bold">Anabolic State</span>
              </div>
              <div className="flex justify-between items-center py-xs border-b border-outline-variant/10">
                <span className="font-label-md text-secondary-fixed-dim uppercase">Water Intake</span>
                <span className="text-white">2.4 / 4.0 L</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex items-center justify-center relative z-10">
            {/* Main Protein Ring */}
            <div className="relative flex items-center justify-center">
              <svg className="w-64 h-64">
                <circle className="text-surface-bright/20" cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" strokeWidth="12"></circle>
                <circle 
                  className="text-primary-fixed progress-ring-circle" 
                  cx="128" cy="128" fill="transparent" r="110" 
                  stroke="currentColor" 
                  strokeDasharray={110 * 2 * Math.PI} 
                  strokeLinecap="round" strokeWidth="12"
                  style={{ strokeDashoffset: getOffset(proPercent, 110) }}
                ></circle>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-display-lg text-[64px] text-white leading-none">{dailyIntake.protein}</span>
                <span className="font-label-md text-primary-fixed uppercase tracking-widest mt-xs">Protein (g)</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col justify-center gap-md relative z-10">
            {/* Macro Sub-rings */}
            <div className="flex items-center gap-md">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle className="text-surface-bright/20" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4"></circle>
                  <circle 
                    className="text-white progress-ring-circle" 
                    cx="32" cy="32" fill="transparent" r="28" 
                    stroke="currentColor" strokeDasharray={28 * 2 * Math.PI} 
                    strokeLinecap="round" strokeWidth="4"
                    style={{ strokeDashoffset: getOffset(calPercent, 28) }}
                  ></circle>
                </svg>
                <span className="absolute font-label-sm text-[10px] text-white">{calPercent}%</span>
              </div>
              <div>
                <p className="font-label-md text-white uppercase">Calories</p>
                <p className="font-body-md text-secondary-fixed-dim text-sm">{dailyIntake.calories} / {targets.calories}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-md">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle className="text-surface-bright/20" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4"></circle>
                  <circle 
                    className="text-primary-fixed/60 progress-ring-circle" 
                    cx="32" cy="32" fill="transparent" r="28" 
                    stroke="currentColor" strokeDasharray={28 * 2 * Math.PI} 
                    strokeLinecap="round" strokeWidth="4"
                    style={{ strokeDashoffset: getOffset(carbPercent, 28) }}
                  ></circle>
                </svg>
                <span className="absolute font-label-sm text-[10px] text-white">{carbPercent}%</span>
              </div>
              <div>
                <p className="font-label-md text-white uppercase">Carbs</p>
                <p className="font-body-md text-secondary-fixed-dim text-sm">{dailyIntake.carbs} / {targets.carbs}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-md">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle className="text-surface-bright/20" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4"></circle>
                  <circle 
                    className="text-primary-fixed progress-ring-circle" 
                    cx="32" cy="32" fill="transparent" r="28" 
                    stroke="currentColor" strokeDasharray={28 * 2 * Math.PI} 
                    strokeLinecap="round" strokeWidth="4"
                    style={{ strokeDashoffset: getOffset(fatPercent, 28) }}
                  ></circle>
                </svg>
                <span className="absolute font-label-sm text-[10px] text-white">{fatPercent}%</span>
              </div>
              <div>
                <p className="font-label-md text-white uppercase">Fats</p>
                <p className="font-body-md text-secondary-fixed-dim text-sm">{dailyIntake.fat} / {targets.fat}</p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW METRICS */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 glass-card rounded-xl p-md group hover:border-primary-fixed/40 transition-colors">
          <div className="flex items-center justify-between mb-sm">
            <span className="material-symbols-outlined text-primary-fixed">water_drop</span>
            <span className="text-xs text-secondary-fixed-dim">+12% vs avg</span>
          </div>
          <p className="font-display-lg text-[40px] leading-none text-white">{metrics.waterIntakeLiters}<span className="text-body-md ml-1 text-secondary-fixed-dim">L</span></p>
          <p className="font-label-md text-secondary-fixed-dim uppercase tracking-wider text-xs mt-1">Water Intake</p>
        </div>
        <div className="col-span-1 md:col-span-2 lg:col-span-3 glass-card rounded-xl p-md group hover:border-primary-fixed/40 transition-colors">
          <div className="flex items-center justify-between mb-sm">
            <span className="material-symbols-outlined text-primary-fixed">bedtime</span>
            <span className="text-xs text-secondary-fixed-dim">Optimal</span>
          </div>
          <p className="font-display-lg text-[40px] leading-none text-white">{metrics.sleepHours}<span className="text-body-md ml-1 text-secondary-fixed-dim">h</span></p>
          <p className="font-label-md text-secondary-fixed-dim uppercase tracking-wider text-xs mt-1">Deep Sleep</p>
        </div>
        <div className="col-span-1 md:col-span-2 lg:col-span-3 glass-card rounded-xl p-md group hover:border-primary-fixed/40 transition-colors">
          <div className="flex items-center justify-between mb-sm">
            <span className="material-symbols-outlined text-primary-fixed">offline_bolt</span>
            <span className="text-xs text-secondary-fixed-dim">Peak Zone</span>
          </div>
          <p className="font-display-lg text-[40px] leading-none text-white">{metrics.powerOutput}<span className="text-body-md ml-1 text-secondary-fixed-dim">%</span></p>
          <p className="font-label-md text-secondary-fixed-dim uppercase tracking-wider text-xs mt-1">Power Output</p>
        </div>
        <div className="col-span-1 md:col-span-2 lg:col-span-3 glass-card rounded-xl p-md group hover:border-primary-fixed/40 transition-colors">
          <div className="flex items-center justify-between mb-sm">
            <span className="material-symbols-outlined text-primary-fixed">favorite</span>
            <span className="text-xs text-secondary-fixed-dim">Resting</span>
          </div>
          <p className="font-display-lg text-[40px] leading-none text-white">{metrics.restingHeartRate}<span className="text-body-md ml-1 text-secondary-fixed-dim">BPM</span></p>
          <p className="font-label-md text-secondary-fixed-dim uppercase tracking-wider text-xs mt-1">Heart Rate</p>
        </div>

      </div>

      <footer className="mt-xl pt-md border-t border-outline-variant/10 text-center pb-md">
        <p className="font-label-sm text-[10px] text-secondary-fixed-dim uppercase tracking-widest">Powered by GYMRAI Neural Engine • V2.4.0</p>
      </footer>
    </div>
  );
}
