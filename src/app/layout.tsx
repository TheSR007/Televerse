import type { Metadata } from 'next';
import { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'TeleVerse 2025 - Cyberpunk University Event',
  description: 'Join us for the most anticipated cyberpunk-themed university event of the year',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-batman">{children}</body>
    </html>
  );
}