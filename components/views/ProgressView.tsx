'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Gem, Terminal, Repeat, Sparkles } from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';
import {
  getIslandsForLanguage,
  getExercisesForLanguage,
  getConceptsForLanguage,
  getLanguageTrack,
} from '@/lib/dcode-data';

export function ProgressView() {
  const { state, resetProgress, navigate } = useDCode();
  const track = getLanguageTrack(state.selectedLanguage);
  const islands = getIslandsForLanguage(state.selectedLanguage);
  const exercises = getExercisesForLanguage(state.selectedLanguage);
  const concepts = getConceptsForLanguage(state.selectedLanguage);

  const totalLessons = islands.reduce((sum, isl) => sum + isl.lessons.length, 0);
  const completedLessonsCount = state.completedLessons.length;
  const solvedExercisesCount = state.completedExercises.length;

  const loopsMastered =
    state.completedLessons.includes('for-loops') || solvedExercisesCount > 0;
  const loopsPct = loopsMastered ? 76 : 62;

  const topicRows = [
    {
      label: 'Variables & Types',
      pct: 92,
      note: 'Mastered',
      barClass: 'bg-success',
      statusTextClass: 'text-success',
    },
    {
      label: 'Conditionals',
      pct: 85,
      note: 'Mastered',
      barClass: 'bg-light-primary',
      statusTextClass: 'text-light-primary',
    },
    {
      label: 'For Loops & Boundaries',
      pct: loopsPct,
      note: loopsMastered
        ? 'Boundary misconception resolved'
        : 'Struggling with off-by-one conditions',
      barClass: 'bg-light-secondary',
      statusTextClass: 'text-light-secondary',
    },
    {
      label: 'Functions',
      pct: 48,
      note: 'Up Next',
      barClass: 'bg-warning',
      statusTextClass: 'text-light-on-surface-variant',
    },
    {
      label: 'Arrays & Strings',
      pct: 30,
      note: 'Not Started',
      barClass: 'bg-light-tertiary',
      statusTextClass: 'text-light-on-surface-variant',
    },
  ];

  const metrics = [
    {
      label: 'Experience Points',
      value: `${state.xp} XP`,
      color: 'text-light-primary',
    },
    {
      label: `${track.name} Concepts`,
      value: `${concepts.length}`,
      color: 'text-light-secondary',
    },
    {
      label: 'Exercises Solved',
      value: `${solvedExercisesCount} / ${exercises.length}`,
      color: 'text-success',
    },
    {
      label: 'Lessons Completed',
      value: `${completedLessonsCount} / ${totalLessons}`,
      color: 'text-warning',
    },
  ];

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-10 flex flex-col gap-6">
      {/* Bloo Achievement Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="bg-bloo-sky-light border border-bloo-sky rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-5"
      >
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <BlooMascot mood="celebrating" size={96} className="shrink-0" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-primary tabular-nums">
              Stage 5 Review · {track.name} Track · Active Streak:{' '}
              {state.streakDays} Days
            </span>
            <h1 className="font-headline text-[30px] leading-[36px] font-bold text-light-on-surface">
              {state.user.name
                ? `${state.user.name}'s Learning Progress`
                : 'Your Adaptive Mastery Dashboard'}
            </h1>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant max-w-xl">
              Concept mastery profile updated live across your diagnostic baseline,
              guided practice, and Socratic AI code reviews.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              navigate('module', {
                islandId: 'loops',
                lessonId: 'for-loops',
                chapterIndex: 0,
                query: 'island=loops&lesson=for-loops',
              })
            }
            className="px-4 py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 whitespace-nowrap"
          >
            Continue Loop Boundaries
          </motion.button>
          <button
            type="button"
            onClick={() => navigate('language')}
            className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
          >
            Switch Track
          </button>
          <button
            type="button"
            onClick={resetProgress}
            className="px-3.5 py-2.5 rounded border border-light-error bg-light-surface-container-lowest text-light-error text-sm font-semibold hover:bg-light-error-container whitespace-nowrap transition-colors"
          >
            Reset Demo
          </button>
        </div>
      </motion.section>

      {/* Top Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: idx * 0.05,
              duration: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="p-6 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest"
          >
            <span className="text-xs font-semibold text-light-on-surface-variant">
              {m.label}
            </span>
            <div
              className={`font-display text-[36px] sm:text-[42px] leading-[48px] font-bold ${m.color} tabular-nums mt-1`}
            >
              {m.value}
            </div>
          </motion.div>
        ))}
      </section>

      {/* Topic Mastery + Achievements & Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 min-w-0 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
              Concept Mastery Profile
            </h2>
            <span className="text-[13px] text-light-on-surface-variant">
              Synced with Learning World &amp; AI Review
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {topicRows.map((row, idx) => (
              <div
                key={row.label}
                title={`${row.label}: ${row.pct}% — ${row.note}`}
                className="flex flex-col gap-1.5"
              >
                <div className="flex justify-between gap-2 text-xs font-semibold">
                  <span className="text-light-on-surface">{row.label}</span>
                  <span className={`${row.statusTextClass} tabular-nums`}>
                    {row.pct}% — {row.note}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                  <motion.div
                    className={`h-full ${row.barClass}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${row.pct}%` }}
                    transition={{
                      delay: 0.1 + idx * 0.06,
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 flex flex-col gap-4">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-3">
            <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
              Earned Achievements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-3 rounded-xl bg-gold-light border border-gold flex items-center gap-2"
              >
                <Gem className="w-4 h-4 text-warning shrink-0" />
                <span className="text-xs font-semibold text-light-on-surface">
                  Ruby Collector
                </span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-3 rounded-xl bg-success-light border border-success flex items-center gap-2"
              >
                <Terminal className="w-4 h-4 text-success shrink-0" />
                <span className="text-xs font-semibold text-light-on-surface">
                  First {track.name} Program
                </span>
              </motion.div>
              {solvedExercisesCount > 0 && (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-3 rounded-xl bg-light-secondary-container border border-light-secondary flex items-center gap-2"
                >
                  <Repeat className="w-4 h-4 text-light-secondary shrink-0" />
                  <span className="text-xs font-semibold text-light-on-surface">
                    Loop Explorer
                  </span>
                </motion.div>
              )}
              {state.diagSubmitted && (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-3 rounded-xl bg-light-primary-container border border-light-primary flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-light-primary shrink-0" />
                  <span className="text-xs font-semibold text-light-on-surface">
                    Diagnostic Ready
                  </span>
                </motion.div>
              )}
            </div>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col gap-3">
            <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
              Recent Activity
            </h2>
            {state.activityLog.length > 0 ? (
              <div className="divide-y divide-light-outline-variant text-[13px]">
                {state.activityLog.map((item) => (
                  <div
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="text-light-on-surface">{item.label}</span>
                    <span className="text-light-on-surface-variant whitespace-nowrap">
                      {item.topic} · {item.time}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-light-on-surface-variant">
                Start a diagnosis, lesson, or coding exercise to see your
                activity here.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
