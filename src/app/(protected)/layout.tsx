'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import NavigationShell from '@/components/NavigationShell';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      // Redirect to login if not authenticated
      router.push('/login');
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-md">
          <div className="w-16 h-16 border-4 border-primary-fixed border-t-transparent rounded-full animate-spin"></div>
          <div className="font-label-md text-label-md uppercase tracking-widest text-primary-fixed">INITIALIZING NEURAL LINK...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    // Will redirect in useEffect
    return null;
  }

  return (
    <NavigationShell>
      {children}
    </NavigationShell>
  );
}
