'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX, Code2, Menu, X } from 'lucide-react';
import { DCodeView, useDCode } from '@/components/DCodeContext';
import { BlooMascot } from '@/components/BlooMascot';
import { AboutBlooModal } from '@/components/AboutBlooModal';
import { getLanguageTrack } from '@/lib/dcode-data';

export function Header() {
  const { state, activeView, navigate, toggleVoice } = useDCode();
  const [aboutBlooOpen, setAboutBlooOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const track = getLanguageTrack(state.selectedLanguage);

  const isDiagnosisActive = (
    ['diagnosis', 'results', 'onboarding', 'tutorial', 'language'] as DCodeView[]
  ).includes(activeView);
  const isModuleActive = (['world', 'module'] as DCodeView[]).includes(activeView);
  const isGuideActive = activeView === 'guide';
  const isPracticeActive = activeView === 'practice';
  const isReviewActive = (['progress', 'completion'] as DCodeView[]).includes(
    activeView
  );

  const navItems: {
    view: DCodeView;
    href: string;
    label: string;
    active: boolean;
  }[] = [
    {
      view: 'diagnosis',
      href: '/diagnosis',
      label: 'Diagnosis',
      active: isDiagnosisActive,
    },
    {
      view: 'module',
      href: '/module',
      label: 'Module',
      active: isModuleActive,
    },
    {
      view: 'guide',
      href: '/guide',
      label: 'Guide',
      active: isGuideActive,
    },
    {
      view: 'practice',
      href: '/practice',
      label: 'Practice',
      active: isPracticeActive,
    },
    {
      view: 'progress',
      href: '/progress',
      label: 'Review',
      active: isReviewActive,
    },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    view: DCodeView
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(view);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Mascot + Brand Wordmark */}
          <div className="inline-flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              onClick={() => setAboutBlooOpen(true)}
              whileHover={{ rotate: -6, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              title="Meet Bloo — Click to learn about our mascot"
              aria-label="Meet Bloo mascot — open mascot guide"
              className="inline-flex items-center justify-center rounded-lg p-0.5 hover:bg-bloo-sky-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors cursor-pointer"
            >
              <BlooMascot
                mood="welcoming"
                size={36}
                animate={false}
                speaking={state.voiceEnabled}
              />
            </motion.button>
            <Link
              href="/"
              onClick={(e) => handleNav(e, 'landing')}
              className="inline-flex items-center text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm whitespace-nowrap shrink-0"
            >
              <span className="font-headline text-[22px] font-bold tracking-tight">
                DCode
              </span>
            </Link>
          </div>

          {/* Zone 2: Desktop 5-Stage Cycle Navigation */}
          <nav
            aria-label="5-Stage Adaptive Learning Cycle"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {navItems.map((item) => (
              <a
                key={item.view}
                href={item.href}
                onClick={(e) => handleNav(e, item.view)}
                className={`relative px-3 py-1.5 rounded text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  item.active
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.active && (
                  <motion.span
                    layoutId="header-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded bg-light-primary-container -z-10"
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher, Voice, Auth / Primary Action + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('language');
              }}
              title="Switch Programming Language Track"
              aria-label={`Active language track: ${track.name}. Click to switch.`}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150"
            >
              <Code2 className="w-3.5 h-3.5 text-light-primary" />
              <span className="font-mono">{track.shortBadge}</span>
              <span className="hidden xl:inline text-light-on-surface-variant">
                · {track.name}
              </span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={toggleVoice}
              aria-label="Toggle voice guidance"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150"
            >
              {state.voiceEnabled ? (
                <Volume2 className="w-4 h-4 text-light-primary" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              <span className="hidden xl:inline">
                {state.voiceEnabled ? 'Voice On' : 'Voice Off'}
              </span>
            </motion.button>

            {state.user.loggedIn && state.user.name ? (
              <a
                href="/progress"
                onClick={(e) => handleNav(e, 'progress')}
                className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="w-7 h-7 rounded-full bg-light-secondary text-light-on-secondary inline-flex items-center justify-center text-xs font-bold">
                  {state.user.name.trim()[0].toUpperCase()}
                </span>
                <span className="hidden sm:inline text-sm font-semibold text-light-on-surface max-w-[110px] truncate">
                  {state.user.name}
                </span>
              </a>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <a
                  href="/auth"
                  onClick={(e) => handleNav(e, 'auth')}
                  className="hidden xl:inline-flex px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-sm font-semibold hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Sign In
                </a>
                <a
                  href="/diagnosis"
                  onClick={(e) => handleNav(e, 'diagnosis')}
                  className="px-3.5 xl:px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 transition-opacity duration-150 whitespace-nowrap shrink-0"
                >
                  <span className="xl:hidden">Start Diagnosis</span>
                  <span className="hidden xl:inline">Start Free Diagnosis</span>
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary transition-colors shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div key="mobile-drawer" className="lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-16 z-10 bg-dark-surface/20"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-16 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant shadow-lg px-4 sm:px-6 py-4 flex flex-col gap-3"
            >
              <nav
                aria-label="Mobile 5-Stage Navigation"
                className="grid grid-cols-2 sm:grid-cols-5 gap-2"
              >
                {navItems.map((item) => (
                  <a
                    key={item.view}
                    href={item.href}
                    onClick={(e) => handleNav(e, item.view)}
                    className={`px-3 py-2.5 rounded-lg border text-sm font-semibold text-center whitespace-nowrap transition-colors ${
                      item.active
                        ? 'border-light-primary bg-light-primary-container text-light-primary'
                        : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={toggleVoice}
                  className="sm:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-xs font-semibold text-light-on-surface"
                >
                  {state.voiceEnabled ? (
                    <Volume2 className="w-4 h-4 text-light-primary" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-light-on-surface-variant" />
                  )}
                  <span>{state.voiceEnabled ? 'Voice On' : 'Voice Off'}</span>
                </button>

                {!state.user.loggedIn && (
                  <div className="flex flex-wrap items-center gap-2 ml-auto">
                    <a
                      href="/auth"
                      onClick={(e) => handleNav(e, 'auth')}
                      className="px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-xs font-semibold text-light-on-surface"
                    >
                      Sign In
                    </a>
                    <a
                      href="/diagnosis"
                      onClick={(e) => handleNav(e, 'diagnosis')}
                      className="sm:hidden px-4 py-2 rounded bg-light-primary text-light-on-primary text-xs font-semibold"
                    >
                      Start Free Diagnosis
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AboutBlooModal
        open={aboutBlooOpen}
        onClose={() => setAboutBlooOpen(false)}
      />
    </>
  );
}
