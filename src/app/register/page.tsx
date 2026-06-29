'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

export default function RegisterPage() {
  const { user, signIn, signUpWithEmail, loading: authLoading } = useAuth();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Only auto-redirect to dashboard if they are already logged in and NOT currently submitting a new registration
    if (user && !authLoading && !isSubmitting) {
      router.push('/dashboard');
    }
  }, [user, authLoading, isSubmitting, router]);

  const handleGoogleSignUp = async () => {
    await signIn();
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    const result = await signUpWithEmail(email, password, name);
    if (result.error) {
      setError(result.error);
      setIsSubmitting(false);
    } else {
      // Option 2 Flow: On success, redirect to login page instead of dashboard
      router.push('/login');
    }
  };

  const loading = authLoading || isSubmitting;

  return (
    <main className="min-h-screen flex items-center justify-center px-gutter pt-[80px] pb-xl relative">
      
      {/* Top Navigation Anchor - Simplified for auth flow */}
      <header className="fixed top-0 left-0 w-full h-20 z-50 flex justify-between items-center px-gutter bg-background/80 backdrop-blur-xl border-b border-white/10">
        <Link href="/" className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary-fixed cursor-pointer">arrow_back</span>
          <h1 className="font-headline-xl text-[24px] uppercase tracking-tighter text-primary-fixed leading-none mt-1">GYMRAI</h1>
        </Link>
        <div className="flex items-center gap-md">
          <Link href="/login" className="font-label-md text-secondary-fixed-dim hover:text-primary-fixed transition-colors duration-300">
            SIGN IN
          </Link>
        </div>
      </header>

      {/* Cinematic Background Container */}
      <div className="kinetic-bg">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div 
          className="w-full h-full bg-cover bg-center" 
          style={{ backgroundImage: "url('/register-bg.png')" }}
        ></div>
      </div>

      {/* Center Glassmorphic Registration Card */}
      <div className="glass-panel-split w-full max-w-[1100px] grid md:grid-cols-2 rounded-xl overflow-hidden shadow-2xl animate-fade-in z-20 relative">
        
        {/* Left Side: Visual Narrative */}
        <div className="hidden md:flex relative p-[48px] flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-60" 
              src="/register-side.png"
              alt="Heavy barbell loaded with plates"
            />
          </div>
          <div className="relative z-10 space-y-md">
            <div className="inline-block px-3 py-1 bg-primary-container/10 border border-primary-container text-primary-container rounded-full text-label-sm font-label-sm tracking-widest uppercase">
              Protocol v4.0
            </div>
            <h2 className="font-display-lg text-[64px] text-primary leading-tight uppercase">
              PUSH BEYOND<br/><span className="text-primary-fixed">LIMITS</span>
            </h2>
            <p className="font-body-lg text-body-lg text-secondary-fixed-dim max-w-sm">
              Synchronize your physiology with our AI-driven neural training network. The elite don't wait for motivation.
            </p>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div className="p-[32px] md:p-[48px] bg-surface-container-lowest/50 flex flex-col justify-center">
          <div className="mb-lg">
            <h3 className="font-headline-xl text-[40px] text-primary uppercase tracking-tight mb-2 leading-none">JOIN THE ELITE</h3>
            <p className="font-body-md text-body-md text-secondary-fixed-dim">Access your performance ecosystem.</p>
          </div>

          <form className="space-y-6" onSubmit={handleEmailSignUp}>
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg font-label-md text-sm">
                {error}
              </div>
            )}
            
            <div className="space-y-4">
              <div className="group">
                <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest block mb-1 group-focus-within:text-primary-fixed transition-colors">Full Name</label>
                <input 
                  className="w-full input-underline py-2 text-primary font-body-md placeholder:opacity-30" 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="group">
                <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest block mb-1 group-focus-within:text-primary-fixed transition-colors">Email Address</label>
                <input 
                  className="w-full input-underline py-2 text-primary font-body-md placeholder:opacity-30" 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="group">
                  <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest block mb-1 group-focus-within:text-primary-fixed transition-colors">Password</label>
                  <input 
                    className="w-full input-underline py-2 text-primary font-body-md" 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="group">
                  <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest block mb-1 group-focus-within:text-primary-fixed transition-colors">Confirm Password</label>
                  <input 
                    className="w-full input-underline py-2 text-primary font-body-md" 
                    type="password" 
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full h-14 bg-primary-fixed text-on-primary-fixed font-headline-lg text-[20px] uppercase flex items-center justify-center gap-4 rounded-lg primary-cta-hover transition-all duration-300 group disabled:opacity-50"
            >
              {loading ? 'AUTHORIZING...' : 'SIGN UP NOW'}
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <div className="relative flex justify-center"><span className="bg-surface-container-lowest/50 px-4 text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest backdrop-blur-sm rounded-full">OR CONTINUE WITH</span></div>
            </div>

            <div className="grid grid-cols-2 gap-md">
              <button 
                type="button"
                onClick={handleGoogleSignUp}
                disabled={loading}
                className="flex items-center justify-center gap-3 py-3 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all rounded-lg disabled:opacity-50 group"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  <path fill="none" d="M0 0h48v48H0z"></path>
                </svg>
                <span className="font-label-md text-label-md text-primary tracking-widest">GOOGLE</span>
              </button>
              <button type="button" className="flex items-center justify-center gap-3 py-3 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all rounded-lg group">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>apps</span>
                <span className="font-label-md text-label-md text-primary tracking-widest">APPLE</span>
              </button>
            </div>
          </form>

          <p className="mt-lg text-center font-label-sm text-label-sm text-secondary-fixed-dim uppercase tracking-widest">
            ALREADY A MEMBER? <Link href="/login" className="text-primary-fixed hover:text-white transition-all ml-1 border-b border-primary-fixed hover:border-white pb-1">SIGN IN</Link>
          </p>
        </div>
      </div>

      {/* Footer Credit Section (Subtle) */}
      <footer className="fixed bottom-0 w-full py-4 px-gutter flex justify-between items-center z-10 pointer-events-none">
        <div className="text-[10px] font-label-sm text-on-surface-variant uppercase tracking-[0.3em]">
          SYSTEM STABILITY: OPTIMAL // ENCRYPTION: ACTIVE
        </div>
        <div className="flex gap-4 pointer-events-auto">
          <Link href="#" className="text-on-surface-variant hover:text-primary-fixed transition-colors"><span className="material-symbols-outlined text-[18px]">info</span></Link>
          <Link href="#" className="text-on-surface-variant hover:text-primary-fixed transition-colors"><span className="material-symbols-outlined text-[18px]">help</span></Link>
        </div>
      </footer>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeInScale 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.98) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </main>
  );
}
