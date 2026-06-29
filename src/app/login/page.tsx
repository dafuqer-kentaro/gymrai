'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
  const { user, signIn, signInWithEmail, loading: authLoading } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user && !authLoading) {
      router.push('/dashboard');
    }
  }, [user, authLoading, router]);

  const handleGoogleSignIn = async () => {
    await signIn();
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    const result = await signInWithEmail(email, password);
    if (result.error) {
      setError(result.error);
      setIsSubmitting(false);
    }
  };

  const loading = authLoading || isSubmitting;

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center md:justify-start">
      {/* Cinematic Background Section */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 z-10 auth-bg-overlay"></div>
        <div 
          className="w-full h-full bg-cover bg-center" 
          style={{ backgroundImage: "url('/login-bg.png')" }}
        ></div>
      </div>

      {/* Login Container */}
      <div className="relative z-20 w-full max-w-container-max mx-auto px-gutter flex items-center h-full">
        
        {/* Glassmorphic Login Panel */}
        <div className="w-full max-w-[480px] glass-panel rounded-xl p-[40px] flex flex-col gap-lg animate-fade-in-up duration-700">
          
          {/* Brand Anchor */}
          <div className="flex flex-col gap-xs">
            <Link href="/">
              <h1 className="font-display-lg text-[72px] text-primary-fixed uppercase tracking-tighter leading-none">GYMRAI</h1>
            </Link>
            <p className="font-label-md text-label-md text-secondary-fixed-dim uppercase tracking-widest">Precision Through Data</p>
          </div>

          {/* Form Heading */}
          <div>
            <h2 className="font-headline-lg text-[32px] text-tertiary mb-xs uppercase">WELCOME BACK</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Access your performance ecosystem.</p>
          </div>

          {/* Login Form */}
          <form className="flex flex-col gap-md" onSubmit={handleEmailSignIn}>
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg font-label-md text-sm">
                {error}
              </div>
            )}
            
            {/* Email Field */}
            <div className="flex flex-col gap-xs group neon-glow-focus">
              <label className="font-label-sm text-label-sm text-secondary-fixed-dim uppercase tracking-widest ml-1" htmlFor="email">Email Address</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-[24px] top-1/2 -translate-y-1/2 text-on-surface-variant">alternate_email</span>
                <input 
                  className="w-full bg-surface-container-lowest border-0 border-b border-white/10 py-md pl-[80px] pr-md text-tertiary placeholder:text-on-tertiary-container focus:ring-0 focus:border-primary-fixed transition-all duration-300" 
                  id="email" 
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-xs group neon-glow-focus">
              <div className="flex justify-between items-center px-1">
                <label className="font-label-sm text-label-sm text-secondary-fixed-dim uppercase tracking-widest" htmlFor="password">Password</label>
                <a className="font-label-sm text-label-sm text-primary-fixed hover:text-tertiary transition-colors uppercase tracking-widest" href="#">Forgot?</a>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-[24px] top-1/2 -translate-y-1/2 text-on-surface-variant">lock</span>
                <input 
                  className="w-full bg-surface-container-lowest border-0 border-b border-white/10 py-md pl-[80px] pr-md text-tertiary placeholder:text-on-tertiary-container focus:ring-0 focus:border-primary-fixed transition-all duration-300" 
                  id="password" 
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Action Button */}
            <button 
              type="submit"
              disabled={loading}
              className="mt-md w-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md py-md rounded-lg uppercase tracking-widest flex items-center justify-center gap-sm group hover:bg-white hover:scale-[1.02] active:scale-95 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? 'INITIALIZING...' : 'LOGIN'}
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_forward</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-md">
            <div className="h-px flex-1 bg-white/5"></div>
            <span className="font-label-sm text-label-sm text-secondary-fixed-dim uppercase tracking-widest">Or Continue With</span>
            <div className="h-px flex-1 bg-white/5"></div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-md">
            <button 
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="flex items-center justify-center gap-sm py-sm border border-white/10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                <path fill="none" d="M0 0h48v48H0z"></path>
              </svg>
              <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-wider">Google</span>
            </button>
            <button className="flex items-center justify-center gap-sm py-sm border border-white/10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>apps</span>
              <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-wider">Apple</span>
            </button>
          </div>

          {/* Footer Link */}
          <div className="text-center pt-md border-t border-white/5">
            <p className="font-body-md text-body-md text-on-surface-variant">
              NEW TO GYMRAI? 
              <Link href="/register" className="text-primary-fixed hover:text-tertiary font-label-md transition-colors ml-sm uppercase tracking-widest">Create Account</Link>
            </p>
          </div>

        </div>
      </div>
      
      <style jsx>{`
        .animate-fade-in-up {
          animation: fadeInUp 0.7s ease-out forwards;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px) translateX(0); }
          to { opacity: 1; transform: translateY(0) translateX(0); }
        }
        @media (min-width: 768px) {
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(0) translateX(-40px); }
            to { opacity: 1; transform: translateY(0) translateX(0); }
          }
        }
      `}</style>
    </main>
  );
}
