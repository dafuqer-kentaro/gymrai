'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
  { name: 'Workout Builder', path: '/workout-builder', icon: 'construction' },
  { name: 'Workout Tracker', path: '/workout-tracker', icon: 'exercise' },
  { name: 'Nutrition', path: '/nutrition', icon: 'nutrition' },
  { name: 'AI Coach', path: '/ai-coach', icon: 'neurology' },
  { name: 'Analytics', path: '/analytics', icon: 'bar_chart' },
  { name: 'Settings', path: '/settings', icon: 'settings' },
  { name: 'Glossary', path: '/glossary', icon: 'menu_book' },
];

export default function NavigationShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { signOut, profile } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeIndex = NAV_ITEMS.findIndex(item => pathname.startsWith(item.path));

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      
      {/* Desktop Sidebar (Hidden on mobile) */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-outline-variant/20 bg-background/80 backdrop-blur-xl h-full z-50 py-md px-sm">
        <div className="mb-xl px-sm">
          <Link href="/dashboard" className="font-display-lg text-headline-xl text-primary-fixed uppercase tracking-tighter">
            GYMRAI
          </Link>
          <p className="font-label-md text-label-md text-secondary-fixed-dim uppercase tracking-widest mt-xs">Elite Performance</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-md p-sm rounded-lg font-label-md text-label-md uppercase tracking-wide transition-all duration-300 ${
                  isActive 
                    ? 'text-primary-fixed bg-surface-bright/5 border-r-2 border-primary-fixed font-bold' 
                    : 'text-secondary-fixed-dim hover:text-primary-fixed hover:bg-surface-bright/10 border-r-2 border-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-[24px]" style={{fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0"}}>{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="mt-auto px-sm pt-md border-t border-outline-variant/10 flex flex-col gap-sm">
          <button 
            className="w-full bg-primary-fixed text-on-primary-fixed font-headline-lg text-body-md py-sm rounded-lg flex items-center justify-center gap-xs uppercase tracking-tighter hover:brightness-110 active:scale-95 transition-all neon-glow"
          >
            Start Workout
            <span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>arrow_forward</span>
          </button>
          <button 
            onClick={() => signOut()}
            className="w-full flex items-center justify-center gap-sm py-sm border border-white/10 rounded-lg font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim hover:bg-white/5 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto relative bg-background pb-20 lg:pb-0 flex flex-col">
        
        {/* Top Navigation Bar */}
        <header className="sticky top-0 h-16 w-full flex justify-between items-center px-md backdrop-blur-md bg-background/40 z-40">
          <div className="flex items-center w-1/2">
            <div className="relative w-full max-w-md group hidden sm:block">
              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-secondary-fixed-dim group-focus-within:text-primary-fixed transition-colors">search</span>
              <input 
                className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant/30 focus:border-primary-fixed focus:ring-0 text-body-md font-body-md py-2 pl-10 pr-4 transition-all" 
                placeholder="Search routines, meals, or analytics..." 
                type="text" 
              />
            </div>
          </div>
          
          <div className="flex items-center gap-md">
            <button className="relative p-2 text-secondary-fixed-dim hover:text-primary-fixed transition-colors active:scale-90">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary-fixed rounded-full"></span>
            </button>
            <button className="p-2 text-secondary-fixed-dim hover:text-primary-fixed transition-colors active:scale-90 hidden sm:block">
              <span className="material-symbols-outlined">history</span>
            </button>
            
            <div className="flex items-center gap-sm ml-sm cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="font-label-md text-label-md text-on-surface leading-none uppercase">{profile?.displayName || 'Athlete'}</p>
                <p className="font-label-sm text-[10px] text-primary-fixed uppercase tracking-widest">Level {profile?.level || 1}</p>
              </div>
              <div className="w-10 h-10 rounded-full border border-primary-fixed/30 group-hover:border-primary-fixed transition-colors overflow-hidden flex items-center justify-center bg-surface-bright">
                {profile?.photoURL ? (
                  <img src={profile.photoURL} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <img src="/avatar-default.png" alt="Avatar" className="w-full h-full object-cover" />
                )}
              </div>
            </div>
          </div>
        </header>

        {children}
      </main>

      {/* Mobile Bottom Dock (Hidden on desktop) */}
      <nav className="lg:hidden fixed bottom-md left-md right-md z-50 glass-card rounded-xl border border-white/10 px-sm py-xs flex justify-around items-center">
        {NAV_ITEMS.slice(0, 4).map((item) => {
          const isActive = pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                isActive ? 'text-primary-fixed bg-primary-fixed/10' : 'text-secondary-fixed-dim'
              }`}
            >
              <span className="material-symbols-outlined text-[24px]" style={{fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0"}}>{item.icon}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider">{item.name.split(' ')[0]}</span>
            </Link>
          );
        })}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
            mobileMenuOpen ? 'text-primary-fixed bg-primary-fixed/10' : 'text-secondary-fixed-dim'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">{mobileMenuOpen ? 'close' : 'menu'}</span>
          <span className="text-[10px] uppercase font-bold tracking-wider">More</span>
        </button>
      </nav>

      {/* Mobile Overlay Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-xl px-lg pb-32 flex flex-col gap-sm overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-md p-md rounded-xl font-headline-lg text-headline-lg uppercase transition-all ${
                  isActive ? 'text-primary-fixed bg-primary-fixed/10' : 'text-secondary-fixed-dim hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined text-[32px]" style={{fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0"}}>{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
          <div className="mt-auto pt-lg">
            <button 
              onClick={() => signOut()}
              className="w-full flex items-center justify-center gap-sm py-md border border-white/10 rounded-xl font-label-md text-label-md uppercase tracking-widest text-white hover:bg-white/5 transition-colors"
            >
              <span className="material-symbols-outlined">logout</span>
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
