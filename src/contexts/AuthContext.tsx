'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import { signInWithGoogle, signOut as authSignOut, signUpWithEmail as authSignUpWithEmail, signInWithEmail as authSignInWithEmail } from '../services/authService';
import { setDocument, getDocument } from '../services/dbService';
import { UserProfile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signUpWithEmail: (email: string, password: string, displayName?: string) => Promise<{ error: string | null }>;
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  signIn: async () => {},
  signUpWithEmail: async () => ({ error: null }),
  signInWithEmail: async () => ({ error: null }),
  signOut: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        // Fetch or create profile
        try {
          let userProfile = await getDocument<UserProfile>(currentUser.uid, 'profile', 'data');
          if (!userProfile) {
            userProfile = {
              id: currentUser.uid,
              displayName: currentUser.displayName || 'Athlete',
              email: currentUser.email,
              photoURL: currentUser.photoURL,
              level: 1,
              settings: {
                units: 'kg',
                advancedMode: false,
                geminiApiKey: null,
                theme: 'dark'
              },
              macroTargets: {
                calories: 2800,
                protein: 182,
                carbs: 250,
                fat: 85
              },
              dailyIntake: {
                calories: 0,
                protein: 0,
                carbs: 0,
                fat: 0
              },
              metrics: {
                waterIntakeLiters: 0,
                sleepHours: 0,
                powerOutput: 0,
                restingHeartRate: 0
              }
            };
            await setDocument(currentUser.uid, 'profile', 'data', userProfile);
          }
          setProfile(userProfile);
        } catch (error) {
          console.error("Error loading user profile:", error);
        }
      } else {
        setProfile(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = async () => {
    await signInWithGoogle();
  };

  const signUpWithEmail = async (email: string, password: string, displayName?: string) => {
    return await authSignUpWithEmail(email, password, displayName);
  };

  const signInWithEmail = async (email: string, password: string) => {
    return await authSignInWithEmail(email, password);
  };

  const signOut = async () => {
    await authSignOut();
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signUpWithEmail, signInWithEmail, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
