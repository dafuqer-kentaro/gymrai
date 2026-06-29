import type { Metadata } from 'next';
import { Anton, Hanken_Grotesk } from 'next/font/google';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
});

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
});

export const metadata: Metadata = {
  title: 'GYMRAI | EVOLVE BEYOND LIMITS',
  description: 'The first AI-native gym ecosystem for high-performance athletes.',
};

import { AuthProvider } from '@/contexts/AuthContext';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${hanken.variable} dark`}>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
      </head>
      <body className="font-body-md text-body-md overflow-x-hidden antialiased bg-background text-on-background">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
