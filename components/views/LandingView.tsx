'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  PlayCircle,
  Code2,
  Brain,
  Repeat,
  Gem,
  Compass,
  ArrowRight,
  ArrowDown,
  CornerDownLeft,
} from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { DCodeView, useDCode } from '@/components/DCodeContext';
import { LANGUAGE_TRACKS, getLanguageTrack } from '@/lib/dcode-data';

const GREETINGS = [
  "Hi! I'm Bloo. Ready for a quick 5-minute diagnostic in your language?",
  "No grades, no pressure—let's spot loop logic gaps together!",
  'Socratic AI helps you discover the bug instead of spoiling the answer.',
  'Switch freely across 24 languages: C, Python, JS, Rust, Go, Java & more!',
];

interface DiagramStage {
  num: string;
  title: string;
  summary: string;
  target: DCodeView;
  icon: React.ComponentType<{ className?: string }>;
  badgeClass: string;
  accentBorder: string;
}

const LEARNING_CYCLE_STAGES: DiagramStage[] = [
  {
    num: '01',
    title: 'Diagnosis',
    summary: 'Spot baseline gaps quickly',
    target: 'diagnosis',
    icon: Compass,
    badgeClass: 'bg-light-secondary-container text-light-secondary',
    accentBorder: 'hover:border-light-secondary',
  },
  {
    num: '02',
    title: 'Module Delivery',
    summary: 'Target exact missed concepts',
    target: 'module',
    icon: BookOpen,
    badgeClass: 'bg-bloo-sky-light text-light-primary',
    accentBorder: 'hover:border-light-primary',
  },
  {
    num: '03',
    title: 'Guided Practice',
    summary: 'Trace code with tiered hints',
    target: 'guide',
    icon: PlayCircle,
    badgeClass: 'bg-light-tertiary-container text-light-tertiary',
    accentBorder: 'hover:border-light-tertiary',
  },
  {
    num: '04',
    title: 'Independent Exercises',
    summary: 'Solve real sandbox tests',
    target: 'practice',
    icon: Code2,
    badgeClass: 'bg-gold-light text-warning',
    accentBorder: 'hover:border-warning',
  },
  {
    num: '05',
    title: 'AI-Driven Evaluation',
    summary: 'Fix logic via Socratic cues',
    target: 'progress',
    icon: Brain,
    badgeClass: 'bg-success-light text-success',
    accentBorder: 'hover:border-success',
  },
];

export function LandingView() {
  const { state, speak, navigate } = useDCode();
  const track = getLanguageTrack(state.selectedLanguage);
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [blooPulse, setBlooPulse] = useState(0);

  const handleBlooClick = () => {
    const nextIdx = (greetingIdx + 1) % GREETINGS.length;
    setGreetingIdx(nextIdx);
    setBlooPulse((p) => p + 1);
    speak(GREETINGS[nextIdx]);
  };

  const handleStageSelect = (stage: DiagramStage) => {
    if (stage.target === 'module') {
      navigate('module', {
        islandId: 'loops',
        lessonId: 'for-loops',
        chapterIndex: 0,
        query: 'island=loops&lesson=for-loops',
      });
      return;
    }
    navigate(stage.target);
  };

  const methodCards = [
    {
      title: '1. Adaptive by Design',
      desc: 'Diagnosis maps your baseline with quick code-reading checks so you skip what you already know and target what you missed.',
      icon: BookOpen,
      iconBg: 'bg-light-secondary-container text-light-secondary',
      onClick: () => navigate('diagnosis'),
    },
    {
      title: '2–3. Module & Guided Practice',
      desc: `Study concise boundary lessons, then solve structured ${track.name} tasks with starter code, live visual traces, and tiered hints.`,
      icon: PlayCircle,
      iconBg: 'bg-bloo-sky-light text-light-primary',
      onClick: () =>
        navigate('module', {
          islandId: 'loops',
          lessonId: 'for-loops',
          chapterIndex: 0,
          query: 'island=loops&lesson=for-loops',
        }),
    },
    {
      title: '4. Safe In-Browser Coding',
      desc: `Write, run, and test real code across ${LANGUAGE_TRACKS.length} languages (C, Python, JS, Rust, Go, Java & more) in an isolated sandbox.`,
      icon: Code2,
      iconBg: 'bg-light-tertiary-container text-light-tertiary',
      onClick: () => navigate('practice'),
    },
    {
      title: '5. Socratic AI Feedback',
      desc: 'Instead of handing over fixed code, AI evaluation spots conceptual misconceptions and asks targeted questions so you solve it yourself.',
      icon: Brain,
      iconBg: 'bg-success-light text-success',
      onClick: () => navigate('practice'),
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center gap-4 min-w-0"
          >
            <div className="text-xs font-semibold text-light-primary tracking-wide">
              AI-Powered Adaptive Programming Platform
            </div>
            <h1 className="font-display text-[28px] leading-[34px] sm:text-[38px] sm:leading-[44px] lg:text-[48px] lg:leading-[54px] tracking-tight font-bold text-light-on-surface text-balance">
              Stop memorizing syntax. Start thinking like a programmer.
            </h1>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
              DCode diagnoses your coding gaps, guides you through real
              programs across {LANGUAGE_TRACKS.length} language tracks, and uses
              Socratic AI feedback to fix misconceptions—without giving away
              the answer.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('diagnosis')}
                className="px-5 sm:px-6 py-3 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 transition-opacity duration-150 whitespace-nowrap shrink-0"
              >
                Start Free Diagnosis
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('language')}
                className="px-5 sm:px-6 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-sm font-semibold hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore {LANGUAGE_TRACKS.length} Tracks
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('world')}
                className="px-4 py-3 rounded text-sm font-semibold text-light-primary hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Demo
              </motion.button>
            </div>
          </motion.div>

          {/* Interactive Hero Bloo Stage — non-overlapping across all viewports */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-4 sm:p-6 min-h-[340px] sm:min-h-[390px] flex flex-col sm:flex-row items-center justify-between sm:justify-center gap-4 overflow-hidden min-w-0"
          >
            {/* Mobile (< sm): Top row of 2 interactive code badges */}
            <div className="grid grid-cols-2 gap-2 w-full sm:hidden">
              <button
                type="button"
                onClick={() =>
                  navigate('guide', { guideEnv: 'variables', query: 'env=variables' })
                }
                className="px-2.5 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-xs text-light-secondary text-center truncate"
              >
                int i = 1;
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate('guide', { guideEnv: 'loops', query: 'env=loops' })
                }
                className="px-2.5 py-1.5 rounded-full bg-gold-light border border-gold font-mono text-xs text-light-on-surface inline-flex items-center justify-center gap-1"
              >
                <Repeat className="w-3.5 h-3.5 text-warning shrink-0" />
                <span>for (i &lt;= 5)</span>
              </button>
            </div>

            {/* Tablet / Desktop (sm+): Floating corner code badges */}
            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.04 }}
              onClick={() =>
                navigate('guide', { guideEnv: 'variables', query: 'env=variables' })
              }
              className="hidden sm:inline-flex island-float cursor-pointer absolute top-5 left-6 px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-[13px] text-light-secondary"
            >
              int i = 1;
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.04 }}
              onClick={() =>
                navigate('guide', { guideEnv: 'loops', query: 'env=loops' })
              }
              className="hidden sm:inline-flex island-float-alt cursor-pointer absolute top-6 right-6 px-3 py-1.5 rounded-full bg-gold-light border border-gold font-mono text-[13px] text-light-on-surface items-center gap-1.5"
            >
              <Repeat className="w-4 h-4 text-warning" />
              <span>for (i &lt;= 5)</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.04 }}
              onClick={() => navigate('practice')}
              className="hidden sm:inline-flex island-float-alt cursor-pointer absolute bottom-6 left-6 px-3 py-1.5 rounded bg-ruby-light border border-ruby text-xs font-semibold text-light-on-error-container items-center gap-1.5"
            >
              <Gem className="w-4 h-4 text-ruby" />
              <span>Socratic AI</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.04 }}
              onClick={() => navigate('world')}
              className="hidden sm:inline-flex island-float cursor-pointer absolute bottom-5 right-6 px-3 py-1.5 rounded bg-light-tertiary-container border border-light-tertiary font-mono text-[13px] text-light-on-tertiary-container"
            >
              {'{ return sum; }'}
            </motion.button>

            <div className="flex flex-col items-center gap-3 sm:gap-4 z-10 sm:py-10 w-full max-w-sm">
              <motion.button
                key={blooPulse}
                type="button"
                onClick={handleBlooClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94, rotate: -4 }}
                initial={blooPulse > 0 ? { scale: 0.9, rotate: 6 } : false}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                title="Click Bloo to hear more!"
                className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-2xl"
              >
                <BlooMascot
                  mood={blooPulse % 2 === 1 ? 'celebrating' : 'welcoming'}
                  size={150}
                  speaking={state.voiceEnabled}
                  className="w-32 h-32 sm:w-[152px] sm:h-[152px]"
                />
              </motion.button>
              <div className="w-36 sm:w-44 h-3.5 rounded-full bg-light-surface-container-high border border-light-outline-variant" />
              <AnimatePresence mode="wait">
                <motion.p
                  key={greetingIdx}
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="px-4 py-2 rounded-2xl sm:rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-xs sm:text-[13px] text-light-on-surface text-center"
                >
                  {GREETINGS[greetingIdx]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Mobile (< sm): Bottom row of 2 interactive code badges */}
            <div className="grid grid-cols-2 gap-2 w-full sm:hidden">
              <button
                type="button"
                onClick={() => navigate('practice')}
                className="px-2.5 py-1.5 rounded bg-ruby-light border border-ruby text-xs font-semibold text-light-on-error-container inline-flex items-center justify-center gap-1"
              >
                <Gem className="w-3.5 h-3.5 text-ruby shrink-0" />
                <span>Socratic AI</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('world')}
                className="px-2.5 py-1.5 rounded bg-light-tertiary-container border border-light-tertiary font-mono text-xs text-light-on-tertiary-container text-center truncate"
              >
                {'{ return sum; }'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5-Stage Adaptive Learning Cycle — Interactive Diagram Box Flow */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 w-full flex flex-col gap-8">
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-light-secondary">
                5-Stage Adaptive Learning Cycle
              </span>
              <h2 className="font-headline text-[22px] sm:text-[26px] leading-[30px] font-bold text-light-on-surface text-balance">
                How DCode turns misconceptions into mastery
              </h2>
            </div>
            <span className="text-xs text-light-on-surface-variant">
              Select any stage box to jump directly there
            </span>
          </div>

          {/* Desktop (>= lg): Horizontal 5-Box Connected Flow Diagram */}
          <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_22px_minmax(0,1fr)_22px_minmax(0,1fr)_22px_minmax(0,1fr)_22px_minmax(0,1fr)] items-stretch gap-2">
            {LEARNING_CYCLE_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <React.Fragment key={stage.num}>
                  <motion.button
                    type="button"
                    onClick={() => handleStageSelect(stage)}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className={`text-left bg-light-surface-container-lowest border border-light-outline-variant ${stage.accentBorder} rounded-xl p-4 flex flex-col gap-2.5 transition-colors duration-150 cursor-pointer min-w-0`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-light-on-surface-variant tabular-nums">
                        Stage {stage.num}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-md ${stage.badgeClass} inline-flex items-center justify-center shrink-0`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="font-headline text-[15px] leading-[20px] font-bold text-light-on-surface">
                      {stage.title}
                    </div>
                    <p className="text-xs leading-[17px] text-light-on-surface-variant">
                      {stage.summary}
                    </p>
                  </motion.button>

                  {idx < LEARNING_CYCLE_STAGES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center text-light-outline"
                    >
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Mobile & Tablet (< lg): Clean Responsive Diagram Stack / Grid */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {LEARNING_CYCLE_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isLast = idx === LEARNING_CYCLE_STAGES.length - 1;
              return (
                <div key={stage.num} className="flex flex-col gap-2">
                  <motion.button
                    type="button"
                    onClick={() => handleStageSelect(stage)}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full h-full text-left bg-light-surface-container-lowest border border-light-outline-variant ${stage.accentBorder} rounded-xl p-4 flex flex-col gap-2 transition-colors duration-150`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-light-on-surface-variant tabular-nums">
                        Stage {stage.num}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-md ${stage.badgeClass} inline-flex items-center justify-center shrink-0`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="font-headline text-[15px] font-bold text-light-on-surface">
                      {stage.title}
                    </div>
                    <p className="text-xs text-light-on-surface-variant">
                      {stage.summary}
                    </p>
                  </motion.button>
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="sm:hidden flex justify-center text-light-outline"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Adaptive Feedback Return Connector */}
          <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-xs text-light-on-surface-variant">
            <span className="inline-flex items-center gap-2">
              <CornerDownLeft className="w-3.5 h-3.5 text-light-primary shrink-0" />
              <span>
                <strong className="text-light-on-surface">
                  Adaptive Loop:
                </strong>{' '}
                Misconceptions found in Stage 05 route back to targeted Stage 02
                Modules &amp; Stage 03 Guides.
              </span>
            </span>
            <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
              {LANGUAGE_TRACKS.length} Language Tracks · {track.name} Active
            </span>
          </div>
        </div>

        {/* 4 Core Value Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {methodCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.title}
                type="button"
                onClick={card.onClick}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.22,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="text-left bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-4 hover:border-light-primary transition-colors duration-150 min-w-0"
              >
                <span
                  className={`w-10 h-10 rounded ${card.iconBg} inline-flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-headline text-[20px] sm:text-[22px] leading-[26px] sm:leading-[28px] font-semibold text-light-on-surface">
                  {card.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-light-on-surface-variant">
                  {card.desc}
                </p>
              </motion.button>
            );
          })}
        </div>

        <footer className="mt-4 pt-6 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-xs text-light-on-surface-variant">
          <span>
            DCode · {LANGUAGE_TRACKS.length} Language Tracks · Active:{' '}
            {track.name}
          </span>
          <span>
            Powered by Huawei Cloud &amp; ModelArts Studio • Huawei ICT
            Competition 2026–2027
          </span>
        </footer>
      </section>
    </div>
  );
}
