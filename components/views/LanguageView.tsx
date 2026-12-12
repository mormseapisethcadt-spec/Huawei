'use client';

import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  CheckCircle2,
  ArrowRight,
  Layers,
  Code2,
  BookOpen,
} from 'lucide-react';
import { useDCode } from '@/components/DCodeContext';
import {
  LANGUAGE_CATEGORIES,
  LANGUAGE_TRACKS,
  LanguageCategory,
  getLanguageTrack,
  getConceptsForLanguage,
  getExercisesForLanguage,
  getIslandsForLanguage,
} from '@/lib/dcode-data';

export function LanguageView() {
  const { state, updateState, addActivity, navigate } = useDCode();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All Tracks' | LanguageCategory>(
    'All Tracks'
  );
  const [syllabusTab, setSyllabusTab] = useState<'concepts' | 'exercises'>(
    'concepts'
  );
  const [syllabusSearch, setSyllabusSearch] = useState('');
  const [islandFilter, setIslandFilter] = useState<string>('all');
  const [showAllExercises, setShowAllExercises] = useState(false);
  const syllabusRef = useRef<HTMLElement>(null);

  const activeTrack = getLanguageTrack(state.selectedLanguage);
  const trackConcepts = useMemo(
    () => getConceptsForLanguage(activeTrack.id),
    [activeTrack.id]
  );
  const trackExercises = useMemo(
    () => getExercisesForLanguage(activeTrack.id),
    [activeTrack.id]
  );
  const trackIslands = useMemo(
    () => getIslandsForLanguage(activeTrack.id),
    [activeTrack.id]
  );

  const filteredTracks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LANGUAGE_TRACKS.filter((track) => {
      const matchesCat =
        category === 'All Tracks' || track.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        track.name.toLowerCase().includes(q) ||
        track.shortBadge.toLowerCase().includes(q) ||
        track.category.toLowerCase().includes(q) ||
        track.paradigm.toLowerCase().includes(q) ||
        track.tagline.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const filteredConcepts = useMemo(() => {
    const q = syllabusSearch.trim().toLowerCase();
    return trackConcepts.filter((c) => {
      if (islandFilter !== 'all' && c.islandId !== islandFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.tier.toLowerCase().includes(q)
      );
    });
  }, [trackConcepts, islandFilter, syllabusSearch]);

  const filteredExercises = useMemo(() => {
    const q = syllabusSearch.trim().toLowerCase();
    return trackExercises.filter((ex) => {
      if (islandFilter !== 'all' && ex.islandId !== islandFilter) return false;
      if (!q) return true;
      return (
        ex.title.toLowerCase().includes(q) ||
        ex.concept.toLowerCase().includes(q) ||
        ex.topic.toLowerCase().includes(q) ||
        ex.difficulty.toLowerCase().includes(q)
      );
    });
  }, [trackExercises, islandFilter, syllabusSearch]);

  const visibleExercises = showAllExercises
    ? filteredExercises
    : filteredExercises.slice(0, 24);

  const handleSelectTrack = (
    trackId: string,
    trackName: string,
    nextView?: 'diagnosis' | 'world' | 'module' | 'practice',
    scrollToSyllabus?: boolean
  ) => {
    updateState((prev) => ({
      ...prev,
      selectedLanguage: trackId,
      lastEvalResult: null,
    }));
    addActivity(`Switched track to ${trackName}`, 'Language Track');
    if (nextView) {
      navigate(nextView);
    } else if (scrollToSyllabus) {
      syllabusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 w-full flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="text-xs font-semibold text-light-primary">
            Language Tracks · {LANGUAGE_TRACKS.length} Supported Languages
          </span>
          <h1 className="font-headline text-[30px] leading-[36px] font-bold text-light-on-surface">
            Choose a programming language track
          </h1>
          <p className="text-[15px] leading-[24px] text-light-on-surface-variant">
            Every track includes its full concept syllabus and lesson-aligned
            exercises across all 5 stages of DCode&apos;s adaptive learning cycle.
          </p>
        </div>

        <div className="w-full lg:w-80 relative">
          <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search languages (Python, Rust, SQL...)"
            aria-label="Search programming languages"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
          />
        </div>
      </div>

      {/* Active Track Summary Banner */}
      <div className="bg-light-primary-container/60 border border-light-primary rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span
            className={`w-12 h-12 rounded-xl ${activeTrack.badgeBgClass} inline-flex items-center justify-center font-headline text-[18px] font-bold shrink-0`}
          >
            {activeTrack.shortBadge}
          </span>
          <div className="flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-light-primary">
                Active Track
              </span>
              <span className="text-xs text-light-on-surface-variant tabular-nums">
                · {activeTrack.paradigm} · {trackConcepts.length} concepts ·{' '}
                {trackExercises.length} exercises
              </span>
            </div>
            <h2 className="font-headline text-[20px] font-semibold text-light-on-surface">
              {activeTrack.name} — Concepts &amp; Lesson-Aligned Practice
            </h2>
            <p className="text-[13px] text-light-on-surface-variant">
              {activeTrack.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('world')}
            className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-sm font-semibold text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap"
          >
            Learning Map
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('diagnosis')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 whitespace-nowrap"
          >
            <span>Start {activeTrack.name} Diagnosis</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter language categories"
          className="inline-flex flex-wrap items-center bg-light-surface-container-low border border-light-outline-variant rounded-lg p-1 gap-1"
        >
          {LANGUAGE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative z-0 px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lang-cat-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded bg-light-surface-container-lowest border border-light-outline-variant -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-semibold text-light-on-surface-variant tabular-nums">
          Showing {filteredTracks.length} of {LANGUAGE_TRACKS.length} tracks
        </span>
      </div>

      {/* Tracks Grid */}
      {filteredTracks.length === 0 ? (
        <div className="p-10 rounded-2xl border border-light-outline-variant bg-light-surface-container-low text-center flex flex-col items-center gap-3">
          <Code2 className="w-8 h-8 text-light-primary" />
          <h2 className="font-headline text-[20px] font-semibold text-light-on-surface">
            No matching language tracks
          </h2>
          <p className="text-sm text-light-on-surface-variant">
            Try clearing your search filter or switching to All Tracks.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('All Tracks');
            }}
            className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTracks.map((track, i) => {
            const isActive = track.id === activeTrack.id;
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.18,
                  delay: Math.min(i * 0.02, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                className={`rounded-2xl p-5 flex flex-col gap-4 transition-colors ${
                  isActive
                    ? 'bg-light-surface-container-lowest border-2 border-light-primary ring-2 ring-light-primary/15'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`w-11 h-11 rounded-xl ${track.badgeBgClass} inline-flex items-center justify-center font-headline text-[16px] font-bold shrink-0`}
                  >
                    {track.shortBadge}
                  </span>
                  {isActive ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Active</span>
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-light-on-surface-variant">
                      {track.category}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface">
                    {track.name}
                  </h2>
                  <span className="text-[11px] font-mono text-light-secondary">
                    {track.paradigm}
                  </span>
                  <p className="text-[13px] leading-[19px] text-light-on-surface-variant mt-1">
                    {track.tagline}
                  </p>
                </div>

                <div className="mt-auto pt-3 border-t border-light-outline-variant flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-light-on-surface-variant tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-light-primary" />
                      {track.conceptsCount} concepts
                    </span>
                    <span>{track.exercisesCount} exercises</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectTrack(track.id, track.name, undefined, true)
                      }
                      className={`flex-1 px-3 py-1.5 rounded text-xs font-semibold border transition-colors ${
                        isActive
                          ? 'border-light-primary bg-light-primary-container text-light-primary'
                          : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                      }`}
                    >
                      {isActive ? 'View Syllabus' : 'Select & Syllabus'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectTrack(track.id, track.name, 'practice')
                      }
                      className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 whitespace-nowrap"
                    >
                      Practice
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Active Track Full Concepts & Exercises Syllabus */}
      <section
        ref={syllabusRef}
        aria-label={`${activeTrack.name} track syllabus`}
        className="mt-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col gap-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-secondary">
              {activeTrack.name} Track Curriculum · Lesson-Aligned Syllabus
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] font-bold text-light-on-surface">
              {trackConcepts.length} Concepts &amp; {trackExercises.length}{' '}
              Exercises in {activeTrack.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center bg-light-surface-container-low border border-light-outline-variant rounded-lg p-1 gap-1">
              <button
                type="button"
                onClick={() => {
                  setSyllabusTab('concepts');
                  setShowAllExercises(false);
                }}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                  syllabusTab === 'concepts'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Concepts ({trackConcepts.length})
              </button>
              <button
                type="button"
                onClick={() => setSyllabusTab('exercises')}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                  syllabusTab === 'exercises'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Exercises ({trackExercises.length})
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={syllabusSearch}
                onChange={(e) => setSyllabusSearch(e.target.value)}
                placeholder={`Filter ${syllabusTab}...`}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>
        </div>

        {/* Lesson Island Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIslandFilter('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
              islandFilter === 'all'
                ? 'border-light-primary bg-light-primary-container text-light-primary'
                : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            All Lessons
          </button>
          {trackIslands.map((isl) => (
            <button
              key={isl.id}
              type="button"
              onClick={() => setIslandFilter(isl.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                islandFilter === isl.id
                  ? 'border-light-primary bg-light-primary-container text-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {isl.title}
            </button>
          ))}
        </div>

        {syllabusTab === 'concepts' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredConcepts.map((concept, idx) => (
              <div
                key={concept.id}
                className="p-4 rounded-xl border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-2 hover:border-light-primary/60 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-light-secondary">
                    #{idx + 1} · {concept.tier}
                  </span>
                  <span className="text-light-on-surface-variant">
                    {trackIslands.find((i) => i.id === concept.islandId)?.title}
                  </span>
                </div>
                <h3 className="font-headline text-[17px] font-semibold text-light-on-surface">
                  {concept.title}
                </h3>
                <p className="text-[13px] leading-[19px] text-light-on-surface-variant">
                  {concept.summary}
                </p>
                <div className="mt-auto pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('module', {
                        islandId: concept.islandId,
                        lessonId: concept.lessonId,
                        chapterIndex: 0,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open Lesson</span>
                  </button>
                  <span className="text-light-outline-variant">·</span>
                  <button
                    type="button"
                    onClick={() => {
                      const match = trackExercises.find(
                        (e) =>
                          e.islandId === concept.islandId &&
                          e.lessonId === concept.lessonId
                      );
                      navigate('practice', {
                        islandId: concept.islandId,
                        lessonId: concept.lessonId,
                        exerciseId: match?.id,
                      });
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-light-tertiary hover:underline"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Practice</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {visibleExercises.map((ex) => {
                const solved = state.completedExercises.includes(ex.id);
                const diffColor =
                  ex.difficulty === 'Beginner'
                    ? 'text-success'
                    : ex.difficulty === 'Intermediate'
                    ? 'text-warning'
                    : 'text-light-error';
                return (
                  <div
                    key={ex.id}
                    className="p-4 rounded-xl border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-2 hover:border-light-primary/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-semibold ${diffColor}`}>
                        #{ex.number} · {ex.difficulty}
                      </span>
                      <span className="text-light-on-surface-variant truncate">
                        {ex.concept}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-[16px] font-semibold text-light-on-surface">
                        {ex.title}
                      </h3>
                      {solved && (
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                      )}
                    </div>
                    <p className="text-[12px] leading-[18px] text-light-on-surface-variant line-clamp-2">
                      {ex.description}
                    </p>
                    <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-light-secondary font-medium">
                        {ex.topic}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          navigate('practice', {
                            islandId: ex.islandId,
                            lessonId: ex.lessonId,
                            exerciseId: ex.id,
                          })
                        }
                        className="px-3 py-1 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 whitespace-nowrap"
                      >
                        Solve in Lab
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredExercises.length > 24 && (
              <div className="flex items-center justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllExercises((v) => !v)}
                  className="px-5 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:bg-light-surface-container"
                >
                  {showAllExercises
                    ? 'Show Compact List (24)'
                    : `Show All ${filteredExercises.length} ${activeTrack.name} Exercises`}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
