import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { DCodeProvider } from '@/components/DCodeContext';
import { Header } from '@/components/Header';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-outfit',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'DCode — AI-Powered Adaptive Programming Learning Platform',
  description:
    'DCode diagnoses your coding gaps, guides you through real C programs, and uses Socratic AI feedback to fix misconceptions—without giving away the answer.',
  openGraph: {
    title: 'DCode — AI-Powered Adaptive Programming Learning Platform',
    description:
      'DCode diagnoses your coding gaps, guides you through real C programs, and uses Socratic AI feedback to fix misconceptions—without giving away the answer.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DCode — AI-Powered Adaptive Programming Learning Platform',
    description:
      'DCode diagnoses your coding gaps, guides you through real C programs, and uses Socratic AI feedback to fix misconceptions—without giving away the answer.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col overflow-x-clip"
      >
        <DCodeProvider>
          <Header />
          <main className="flex-1 flex flex-col">{children}</main>
        </DCodeProvider>
      </body>
    </html>
  );
}
