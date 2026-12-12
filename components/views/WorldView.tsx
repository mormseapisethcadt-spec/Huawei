'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Terminal,
  Package,
  GitBranch,
  Repeat,
  Columns3,
  Cog,
  Star,
  CheckCircle2,
  Circle,
  ArrowRight,
  Code2,
} from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';
import {
  Island,
  getIslandsForLanguage,
  getLanguageTrack,
  getExercisesForLanguage,
} from '@/lib/dcode-data';

function IslandIcon({ name }: { name: Island['iconName'] }) {
  switch (name) {
    case 'terminal':
      return <Terminal className="w-4 h-4 sm:w-5 sm:h-5" />;
    case 'package':
      return <Package className="w-4 h-4 sm:w-5 sm:h-5" />;
    case 'git-branch':
      return <GitBranch className="w-4 h-4 sm:w-5 sm:h-5" />;
    case 'repeat':
      return <Repeat className="w-4 h-4 sm:w-5 sm:h-5" />;
    case 'columns':
      return <Columns3 className="w-4 h-4 sm:w-5 sm:h-5" />;
    case 'cog':
      return <Cog className="w-4 h-4 sm:w-5 sm:h-5" />;
  }
}

interface IslandThemePalette {
  topSurface: string;
  topRim: string;
  rockFill: string;
  rockShadow: string;
  accentHex: string;
}

const ISLAND_PALETTES: Record<string, IslandThemePalette> = {
  basics: {
    topSurface: 'bg-light-surface-container-lowest',
    topRim: 'border-light-primary',
    rockFill: '#8CA8C5',
    rockShadow: '#587494',
    accentHex: '#246BA9',
  },
  variables: {
    topSurface: 'bg-bloo-sky-light',
    topRim: 'border-bloo-sky',
    rockFill: '#78A6CC',
    rockShadow: '#49779E',
    accentHex: '#246BA9',
  },
  conditions: {
    topSurface: 'bg-success-light',
    topRim: 'border-success',
    rockFill: '#75A58E',
    rockShadow: '#4A7963',
    accentHex: '#287A50',
  },
  loops: {
    topSurface: 'bg-gold-light',
    topRim: 'border-gold',
    rockFill: '#C29B59',
    rockShadow: '#8F6A2E',
    accentHex: '#956515',
  },
  arrays: {
    topSurface: 'bg-light-tertiary-container',
    topRim: 'border-light-tertiary',
    rockFill: '#6BA4AC',
    rockShadow: '#3D727A',
    accentHex: '#087F8C',
  },
  functions: {
    topSurface: 'bg-light-secondary-container',
    topRim: 'border-light-secondary',
    rockFill: '#9B89C2',
    rockShadow: '#6C5996',
    accentHex: '#7956BF',
  },
};

// Archipelago positions (percentage coordinates matching the 900x560 SVG viewBox)
const ARCHIPELAGO_COORDS = [
  { xPct: 18, yPct: 28, svgX: 162, svgY: 157 },
  { xPct: 50, yPct: 22, svgX: 450, svgY: 123 },
  { xPct: 82, yPct: 29, svgX: 738, svgY: 162 },
  { xPct: 80, yPct: 74, svgX: 720, svgY: 414 },
  { xPct: 50, yPct: 80, svgX: 450, svgY: 448 },
  { xPct: 18, yPct: 72, svgX: 162, svgY: 403 },
];

function FloatingIslandNode({
  island,
  idx,
  isSelected,
  isRec,
  allDone,
  masteryPct,
  onSelect,
  compact = false,
}: {
  island: Island;
  idx: number;
  isSelected: boolean;
  isRec: boolean;
  allDone: boolean;
  masteryPct: number;
  onSelect: () => void;
  compact?: boolean;
}) {
  const palette = ISLAND_PALETTES[island.id] || ISLAND_PALETTES.basics;
  const statusText = isRec
    ? 'Recommended'
    : allDone
    ? 'Mastered'
    : island.statusLabel;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.22,
        delay: idx * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onSelect}
      aria-pressed={isSelected}
      aria-label={`Select ${island.title} island (${masteryPct}% mastery)`}
      className={`${
        idx % 2 === 0 ? 'island-float' : 'island-float-alt'
      } group relative flex flex-col items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-3xl cursor-pointer ${
        compact ? 'w-[220px] sm:w-[240px]' : 'w-[158px] xl:w-[196px]'
      }`}
    >
      {/* Bloo perched on top of the active island */}
      {isSelected && (
        <motion.div
          layoutId="world-bloo-station"
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="pointer-events-none -mb-3 z-20 drop-shadow-sm"
        >
          <BlooMascot
            mood="exploring"
            size={48}
            className="w-11 h-11 xl:w-[54px] xl:h-[54px]"
          />
        </motion.div>
      )}

      {/* Lush Floating Island Plateau */}
      <div
        className={`relative z-10 w-full rounded-[26px] border-2 ${palette.topRim} ${palette.topSurface} px-3 py-2.5 xl:px-4 xl:py-3 flex flex-col items-center text-center gap-1.5 shadow-sm transition-shadow ${
          isSelected
            ? 'ring-4 ring-light-primary/30 shadow-md'
            : 'group-hover:shadow-md'
        }`}
      >
        <div className="flex items-center justify-between w-full gap-1">
          <span
            className={`w-7 h-7 xl:w-8 xl:h-8 rounded-full ${island.badgeClass} inline-flex items-center justify-center shrink-0`}
          >
            <IslandIcon name={island.iconName} />
          </span>
          <span className="font-mono text-[10px] xl:text-[11px] font-semibold text-light-on-surface-variant truncate">
            {statusText}
          </span>
        </div>

        <h2 className="font-headline text-[14px] xl:text-[16px] leading-tight font-bold text-light-on-surface truncate w-full">
          {island.title}
        </h2>

        <div className="w-full flex items-center gap-2">
          <div className="flex-1 h-1.5 rounded-full bg-light-surface-container overflow-hidden">
            <motion.div
              className="h-full bg-light-primary"
              initial={false}
              animate={{ width: `${masteryPct}%` }}
              transition={{ duration: 0.25 }}
            />
          </div>
          <span className="font-mono text-[10px] xl:text-[11px] font-semibold text-light-on-surface-variant tabular-nums shrink-0">
            {masteryPct}%
          </span>
        </div>
      </div>

      {/* Sculpted Underside Floating Rock / Cliff SVG */}
      <svg
        viewBox="0 0 180 42"
        className="w-[86%] h-auto -mt-1 pointer-events-none select-none"
        aria-hidden="true"
      >
        <path
          d="M 10 2 L 170 2 L 146 22 L 112 34 L 84 30 L 58 37 L 28 20 Z"
          fill={palette.rockFill}
        />
        <path
          d="M 90 2 L 170 2 L 146 22 L 112 34 L 84 30 Z"
          fill={palette.rockShadow}
          opacity="0.42"
        />
        {/* Floating pebbles underneath the island */}
        <circle cx="34" cy="34" r="3" fill={palette.rockShadow} opacity="0.6" />
        <circle cx="136" cy="36" r="2.5" fill={palette.rockFill} opacity="0.8" />
        <circle cx="92" cy="40" r="2" fill={palette.rockShadow} opacity="0.5" />
      </svg>

      {/* Subtle Sky Shadow beneath island */}
      <div
        aria-hidden="true"
        className="w-2/3 h-2 rounded-full bg-light-primary/15 blur-[1px] -mt-0.5"
      />
    </motion.button>
  );
}

export function WorldView() {
  const {
    state,
    updateState,
    toggleLessonDone,
    addActivity,
    diagnosticSummary,
    navigate,
  } = useDCode();
  const [filter, setFilter] = useState<'all' | 'recommended' | 'completed'>(
    'all'
  );
  const track = getLanguageTrack(state.selectedLanguage);
  const islands = getIslandsForLanguage(state.selectedLanguage);
  const trackExercises = getExercisesForLanguage(state.selectedLanguage);

  const recommendedId = state.diagSubmitted
    ? diagnosticSummary.recommendedIsland.id
    : 'loops';

  const filteredIslands = islands.filter((isl) => {
    if (filter === 'recommended') return isl.id === recommendedId;
    if (filter === 'completed') {
      return isl.lessons.some((l) => state.completedLessons.includes(l.id));
    }
    return true;
  });

  const activeIsland =
    filteredIslands.find((i) => i.id === state.activeIslandId) ||
    filteredIslands[0] ||
    islands.find((i) => i.id === state.activeIslandId) ||
    islands[3];
  const recommendedIsland =
    islands.find((i) => i.id === recommendedId) || islands[3];
  const totalLessons = islands.reduce((acc, isl) => acc + isl.lessons.length, 0);
  const completedCount = state.completedLessons.length;

  const handleOpenLesson = (islandId: string, lessonId: string) => {
    addActivity(`Opened lesson: ${lessonId}`, 'Module');
    navigate('module', {
      islandId,
      lessonId,
      chapterIndex: 0,
      query: `island=${islandId}&lesson=${lessonId}`,
    });
  };

  const handlePracticeLesson = (islandId: string, lessonId: string) => {
    const match =
      trackExercises.find(
        (ex) => ex.islandId === islandId && ex.lessonId === lessonId
      ) || trackExercises.find((ex) => ex.islandId === islandId);
    navigate('practice', {
      islandId,
      lessonId,
      exerciseId: match?.id,
    });
  };

  const getIslandMeta = (isl: Island) => {
    const isSelected = isl.id === activeIsland.id;
    const isRec = isl.id === recommendedId;
    const doneCount = isl.lessons.filter((l) =>
      state.completedLessons.includes(l.id)
    ).length;
    const allDone = doneCount === isl.lessons.length;

    const masteryPct =
      isl.id === 'loops' &&
      (state.completedLessons.includes('for-loops') ||
        state.completedExercises.length > 0)
        ? 76
        : isl.masteryPct;

    return { isSelected, isRec, allDone, masteryPct };
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-6 flex flex-col gap-6">
      {/* Top Context & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant">
            <span className="font-semibold text-light-tertiary">
              Adaptive Learning Map · {track.name} Track
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigate('language')}
              className="font-semibold text-light-primary hover:underline"
            >
              Switch Language
            </button>
          </div>
          <h1 className="font-headline text-[30px] leading-[36px] font-bold text-light-on-surface">
            Interactive Learning World
          </h1>
          <p className="text-[15px] leading-[24px] text-light-on-surface-variant">
            Travel from island to island across {track.name} concepts, or jump
            directly into <strong>{recommendedIsland.title}</strong> to
            strengthen your next priority topic.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter islands"
            className="inline-flex flex-wrap items-center bg-light-surface-container-low border border-light-outline-variant rounded-lg p-1 gap-1"
          >
            {(
              [
                ['all', `All Islands (${islands.length})`],
                ['recommended', 'Recommended'],
                ['completed', 'Completed'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`relative px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                  filter === key
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {filter === key && (
                  <motion.span
                    layoutId="world-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded bg-light-surface-container-lowest border border-light-outline-variant -z-10"
                  />
                )}
                {label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 bg-gold-light border border-gold rounded-full px-4 py-2 text-sm">
            <Star className="w-4 h-4 text-warning fill-gold" />
            <span className="font-semibold text-light-on-surface tabular-nums">
              {state.xp} XP
            </span>
            <span className="text-light-outline-variant">·</span>
            <span className="text-[13px] text-light-on-surface-variant tabular-nums">
              {completedCount}/{totalLessons} lessons
            </span>
          </div>
        </div>
      </div>

      {/* Archipelago Map + Island Detail Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label="Floating islands map"
          className="lg:col-span-8 min-w-0 relative bg-gradient-to-b from-bloo-sky-light via-[#DCF0FD] to-[#C8E6FB] border border-light-outline-variant rounded-2xl p-4 sm:p-6 overflow-hidden min-h-[440px] md:min-h-[580px]"
        >
          {/* Decorative Sky Clouds */}
          <motion.div
            animate={{ x: [0, 14, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-6 left-10 w-28 h-8 rounded-full bg-light-surface-container-lowest/75"
          />
          <motion.div
            animate={{ x: [0, -16, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-14 right-14 w-36 h-10 rounded-full bg-light-surface-container-lowest/75"
          />
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-10 left-1/3 w-32 h-9 rounded-full bg-light-surface-container-lowest/65"
          />

          {filteredIslands.length === 0 ? (
            <div className="relative z-10 flex flex-col items-center justify-center min-h-[460px] text-center gap-3">
              <BlooMascot mood="thinking" size={88} />
              <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                No completed islands yet
              </h2>
              <p className="text-sm text-light-on-surface-variant max-w-sm">
                Explore any island or check off a lesson in the inspector to see
                your completed islands here.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold"
              >
                Show All Islands
              </button>
            </div>
          ) : filter === 'all' ? (
            <>
              {/* Desktop & Tablet (md+): Connected Winding Archipelago Constellation */}
              <div className="hidden md:block relative w-full h-[560px]">
                {/* Curved Island-to-Island Sky Bridges matching ARCHIPELAGO_COORDS */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 900 560"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {/* 1 -> 2 */}
                  <path
                    d="M 162 157 Q 306 72 450 123"
                    stroke="#246BA9"
                    strokeWidth="4"
                    strokeDasharray="9 8"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.45"
                  />
                  {/* 2 -> 3 */}
                  <path
                    d="M 450 123 Q 594 82 738 162"
                    stroke="#287A50"
                    strokeWidth="4"
                    strokeDasharray="9 8"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.45"
                  />
                  {/* 3 -> 4 */}
                  <path
                    d="M 738 162 C 815 248 805 338 720 414"
                    stroke="#956515"
                    strokeWidth="4"
                    strokeDasharray="9 8"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.48"
                  />
                  {/* 4 -> 5 */}
                  <path
                    d="M 720 414 Q 585 480 450 448"
                    stroke="#087F8C"
                    strokeWidth="4"
                    strokeDasharray="9 8"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.45"
                  />
                  {/* 5 -> 6 */}
                  <path
                    d="M 450 448 Q 306 478 162 403"
                    stroke="#7956BF"
                    strokeWidth="4"
                    strokeDasharray="9 8"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.45"
                  />

                  {/* Stepping-stone clouds along paths */}
                  <circle cx="306" cy="108" r="6" fill="#FFFFFF" opacity="0.85" />
                  <circle cx="594" cy="112" r="6" fill="#FFFFFF" opacity="0.85" />
                  <circle cx="772" cy="288" r="6" fill="#FFFFFF" opacity="0.85" />
                  <circle cx="585" cy="444" r="6" fill="#FFFFFF" opacity="0.85" />
                  <circle cx="306" cy="440" r="6" fill="#FFFFFF" opacity="0.85" />
                </svg>

                {filteredIslands.map((isl, idx) => {
                  const pos = ARCHIPELAGO_COORDS[idx] || ARCHIPELAGO_COORDS[0];
                  const meta = getIslandMeta(isl);
                  return (
                    <div
                      key={isl.id}
                      style={{ left: `${pos.xPct}%`, top: `${pos.yPct}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                    >
                      <FloatingIslandNode
                        island={isl}
                        idx={idx}
                        isSelected={meta.isSelected}
                        isRec={meta.isRec}
                        allDone={meta.allDone}
                        masteryPct={meta.masteryPct}
                        onSelect={() =>
                          updateState((prev) => ({
                            ...prev,
                            activeIslandId: isl.id,
                          }))
                        }
                      />
                    </div>
                  );
                })}
              </div>

              {/* Mobile (< md): Winding Zig-Zag Island-to-Island Trail */}
              <div className="md:hidden relative z-10 flex flex-col gap-1 py-2">
                {filteredIslands.map((isl, idx) => {
                  const meta = getIslandMeta(isl);
                  const alignRight = idx % 2 === 1;
                  const isLast = idx === filteredIslands.length - 1;
                  return (
                    <div key={isl.id} className="flex flex-col">
                      <div
                        className={`flex ${
                          alignRight ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <FloatingIslandNode
                          island={isl}
                          idx={idx}
                          isSelected={meta.isSelected}
                          isRec={meta.isRec}
                          allDone={meta.allDone}
                          masteryPct={meta.masteryPct}
                          compact
                          onSelect={() =>
                            updateState((prev) => ({
                              ...prev,
                              activeIslandId: isl.id,
                            }))
                          }
                        />
                      </div>

                      {!isLast && (
                        <svg
                          viewBox="0 0 240 36"
                          className="w-48 h-8 mx-auto pointer-events-none"
                          aria-hidden="true"
                        >
                          <path
                            d={
                              alignRight
                                ? 'M 185 2 C 185 22, 55 14, 55 34'
                                : 'M 55 2 C 55 22, 185 14, 185 34'
                            }
                            stroke="#246BA9"
                            strokeWidth="3"
                            strokeDasharray="6 6"
                            strokeLinecap="round"
                            fill="none"
                            opacity="0.5"
                          />
                          <circle cx="120" cy="18" r="4.5" fill="#FFFFFF" opacity="0.9" />
                        </svg>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            /* Filtered view (Recommended or Completed): Centered Floating Islands */
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-8 min-h-[380px] md:min-h-[500px] py-6">
              {filteredIslands.map((isl, idx) => {
                const meta = getIslandMeta(isl);
                return (
                  <FloatingIslandNode
                    key={isl.id}
                    island={isl}
                    idx={idx}
                    isSelected={meta.isSelected}
                    isRec={meta.isRec}
                    allDone={meta.allDone}
                    masteryPct={meta.masteryPct}
                    compact
                    onSelect={() =>
                      updateState((prev) => ({
                        ...prev,
                        activeIslandId: isl.id,
                      }))
                    }
                  />
                );
              })}
            </div>
          )}
        </section>

        {/* Right Island Inspector & Lesson Launcher */}
        <aside className="lg:col-span-4 min-w-0 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 sm:p-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIsland.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-light-outline-variant">
                <BlooMascot mood="exploring" size={64} />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-light-secondary">
                    {activeIsland.subtitle}
                  </span>
                  <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                    {activeIsland.title}
                  </h2>
                </div>
              </div>

              <p className="text-[13px] leading-[20px] text-light-on-surface-variant">
                {activeIsland.theme}
              </p>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-light-on-surface-variant">
                  Island Lessons
                </span>
                {activeIsland.lessons.map((l, i) => {
                  const done = state.completedLessons.includes(l.id);
                  return (
                    <div
                      key={l.id}
                      className="p-3 rounded-xl border border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-2 hover:border-light-primary/60 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => handleOpenLesson(activeIsland.id, l.id)}
                        className="flex-1 text-left flex flex-col hover:text-light-primary transition-colors min-w-0"
                      >
                        <span className="text-sm font-semibold text-light-on-surface">
                          {i + 1}. {l.title}
                        </span>
                        <span className="text-xs text-light-on-surface-variant">
                          {l.duration} · Module + Guide + Practice
                        </span>
                      </button>
                      <div className="flex items-center gap-1 shrink-0">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() => toggleLessonDone(l.id)}
                          aria-label={`Mark ${l.title} ${
                            done ? 'incomplete' : 'complete'
                          }`}
                          className="p-1.5 rounded-full hover:bg-light-surface-container transition-colors"
                        >
                          {done ? (
                            <CheckCircle2 className="w-5 h-5 text-success" />
                          ) : (
                            <Circle className="w-5 h-5 text-light-outline" />
                          )}
                        </motion.button>
                        <button
                          type="button"
                          onClick={() => handlePracticeLesson(activeIsland.id, l.id)}
                          title={`Practice ${l.title} in ${track.name}`}
                          aria-label={`Practice ${l.title}`}
                          className="p-1.5 rounded-full hover:bg-light-tertiary-container text-light-tertiary transition-colors"
                        >
                          <Code2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenLesson(activeIsland.id, l.id)}
                          aria-label={`Open ${l.title}`}
                          className="p-1.5 rounded-full hover:bg-light-primary-container text-light-primary transition-colors"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    handleOpenLesson(
                      activeIsland.id,
                      activeIsland.lessons[0].id
                    )
                  }
                  className="w-full py-3 rounded bg-light-primary text-light-on-primary text-sm font-semibold text-center hover:opacity-95 transition-opacity"
                >
                  Open {activeIsland.title} Lesson
                </motion.button>
                <button
                  type="button"
                  onClick={() =>
                    handlePracticeLesson(
                      activeIsland.id,
                      activeIsland.lessons[0].id
                    )
                  }
                  className="w-full py-2.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface text-xs font-semibold hover:bg-light-surface-container transition-colors"
                >
                  Practice {activeIsland.title} (
                  {
                    trackExercises.filter((e) => e.islandId === activeIsland.id)
                      .length
                  }{' '}
                  Exercises)
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </div>
  );
}
