'use client';

import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Search,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { EvaluationResult, useDCode } from '@/components/DCodeContext';
import {
  getExercisesForLanguage,
  getIslandsForLanguage,
  getLanguageTrack,
} from '@/lib/dcode-data';

const QUICK_FOLLOWUPS: Record<string, string> = {
  'Why is 6 skipped?':
    'When the counter reaches 6, an exclusive upper bound evaluates to false—so the loop exits before adding 6.',
  'Show a smaller example':
    'Try tracing n = 2: an exclusive stop right before 2 finishes immediately, returning 0 instead of 2.',
};

export function PracticeView() {
  const {
    state,
    updateState,
    markExerciseSolved,
    markLessonCompleted,
    navigate,
  } = useDCode();

  const track = getLanguageTrack(state.selectedLanguage);
  const exercises = useMemo(
    () => getExercisesForLanguage(state.selectedLanguage),
    [state.selectedLanguage]
  );
  const islands = useMemo(
    () => getIslandsForLanguage(state.selectedLanguage),
    [state.selectedLanguage]
  );

  const activeIdx = Math.max(
    0,
    exercises.findIndex((e) => e.id === state.activeExerciseId)
  );
  const ex = exercises[activeIdx] || exercises[0];

  const [islandFilter, setIslandFilter] = useState<string>('all');
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogQuery, setCatalogQuery] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const lastResult = state.lastEvalResult;
  const [showEval, setShowEval] = useState(false);
  const [loadingMode, setLoadingMode] = useState<'run' | 'submit' | null>(null);
  const [apiError, setApiError] = useState('');
  const [quickReplyNote, setQuickReplyNote] = useState('');
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const filteredExercises = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    return exercises.filter((item) => {
      if (islandFilter !== 'all' && item.islandId !== islandFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.concept.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.difficulty.toLowerCase().includes(q)
      );
    });
  }, [exercises, islandFilter, catalogQuery]);

  // Keep a clean strip of exercises aligned with the active filter (always including the active exercise)
  const stripExercises = useMemo(() => {
    const base = filteredExercises.slice(0, 8);
    if (!base.some((item) => item.id === ex.id)) {
      return [ex, ...base.slice(0, 7)];
    }
    return base;
  }, [filteredExercises, ex]);

  const draftKey = `${track.id}:${ex.id}`;
  const storedDraft =
    state.practiceDrafts[draftKey] ??
    (track.id === 'c' ? state.practiceDrafts[ex.id] : undefined);
  const code = storedDraft !== undefined ? storedDraft : ex.starter;

  const lineCount = Math.max(code.split('\n').length, 12);

  const guideEnvForExercise =
    islands.find((i) => i.id === ex.islandId)?.guideEnv || 'loops';

  const handleSelectExerciseById = (exerciseId: string) => {
    setHintLevel(0);
    setShowEval(false);
    setApiError('');
    setQuickReplyNote('');
    updateState((prev) => ({
      ...prev,
      activeExerciseId: exerciseId,
      lastEvalResult: null,
    }));
  };

  const handleSelectExercise = (idx: number) => {
    const target = exercises[idx] || exercises[0];
    handleSelectExerciseById(target.id);
  };

  const handleCodeChange = (nextCode: string) => {
    updateState((prev) => ({
      ...prev,
      practiceDrafts: {
        ...prev.practiceDrafts,
        [draftKey]: nextCode,
      },
    }));
  };

  const handleResetDraft = () => {
    handleCodeChange(ex.starter);
    updateState((prev) => ({
      ...prev,
      lastEvalResult: null,
    }));
    setShowEval(false);
    setApiError('');
    setQuickReplyNote('');
  };

  const handleEvaluate = async (mode: 'run' | 'submit') => {
    setLoadingMode(mode);
    setShowEval(false);
    updateState((prev) => ({ ...prev, lastEvalResult: null }));
    setApiError('');
    setQuickReplyNote('');
    try {
      const res = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language: track.name,
          exerciseTitle: ex.title,
          exerciseDescription: ex.description,
          constraints: ex.constraints,
          expectedOutput: ex.outputFormat,
          mode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error || `Could not evaluate ${track.name} code.`);
        setLoadingMode(null);
        return;
      }
      const evalResult: EvaluationResult = data;
      updateState((prev) => ({
        ...prev,
        lastEvalResult: evalResult,
      }));
      if (mode === 'submit' && evalResult.status === 'Accepted') {
        markExerciseSolved(ex.id, ex.title, ex.topic);
      }
      setShowEval(mode === 'submit');
    } catch {
      setApiError('Network error while contacting the AI review service.');
    } finally {
      setLoadingMode(null);
    }
  };

  const handleCompleteLesson = () => {
    markLessonCompleted(ex.lessonId || state.activeLessonId || 'for-loops');
    navigate('completion');
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-5 flex flex-col gap-4 flex-1">
      {/* Contextual Practice Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('world')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Learning Map</span>
          </button>
          <button
            type="button"
            onClick={() =>
              navigate('module', {
                islandId: ex.islandId,
                lessonId: ex.lessonId,
                chapterIndex: 0,
              })
            }
            className="px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-xs font-semibold text-light-secondary hover:bg-light-secondary-container whitespace-nowrap transition-colors"
          >
            Aligned Lesson
          </button>
          <button
            type="button"
            onClick={() =>
              navigate('guide', {
                guideEnv: guideEnvForExercise,
                query: `env=${guideEnvForExercise}`,
              })
            }
            className="px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-xs font-semibold text-light-tertiary hover:bg-light-tertiary-container whitespace-nowrap transition-colors"
          >
            Revisit Guide
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('language')}
            className="px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-xs font-semibold text-light-primary hover:bg-light-primary-container whitespace-nowrap transition-colors"
          >
            {track.name} · Switch Track
          </button>
          <button
            type="button"
            onClick={() => setCatalogOpen((o) => !o)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-xs font-semibold hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
          >
            <span>All {exercises.length} Exercises</span>
            {catalogOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() =>
              handleSelectExercise(
                (activeIdx - 1 + exercises.length) % exercises.length
              )
            }
            className="px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-xs font-semibold hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() =>
              handleSelectExercise((activeIdx + 1) % exercises.length)
            }
            className="px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-xs font-semibold hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
          >
            Next
          </button>
        </div>
      </div>

      {/* Lesson Alignment Filter + Quick Strip */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIslandFilter('all')}
            className={`px-3 py-1 rounded-full border text-xs font-semibold transition-colors ${
              islandFilter === 'all'
                ? 'border-light-primary bg-light-primary-container text-light-primary'
                : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            All ({exercises.length})
          </button>
          {islands.map((isl) => {
            const count = exercises.filter((e) => e.islandId === isl.id).length;
            return (
              <button
                key={isl.id}
                type="button"
                onClick={() => setIslandFilter(isl.id)}
                className={`px-3 py-1 rounded-full border text-xs font-semibold transition-colors ${
                  islandFilter === isl.id
                    ? 'border-light-primary bg-light-primary-container text-light-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {isl.title} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {stripExercises.map((item) => {
            const active = item.id === ex.id;
            const solved = state.completedExercises.includes(item.id);
            const diffColor =
              item.difficulty === 'Beginner'
                ? 'text-success'
                : item.difficulty === 'Intermediate'
                ? 'text-warning'
                : 'text-light-error';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectExerciseById(item.id)}
                className={`relative z-0 px-3.5 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-light-primary text-light-on-surface'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="practice-ex-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-light-primary-container -z-10"
                  />
                )}
                <span className="font-mono text-light-on-surface-variant">
                  #{item.number}
                </span>
                <span className={diffColor}>{item.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span>{item.title}</span>
                {solved && <CheckCircle2 className="w-3.5 h-3.5 text-success" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable Full Track Exercise Catalog */}
      <AnimatePresence>
        {catalogOpen && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-4 flex flex-col gap-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-light-on-surface">
                {track.name} Exercise Catalog ({filteredExercises.length} of{' '}
                {exercises.length})
              </span>
              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={catalogQuery}
                  onChange={(e) => setCatalogQuery(e.target.value)}
                  placeholder="Search exercise title, concept..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-xs text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 max-h-64 overflow-y-auto pr-1">
              {filteredExercises.map((item) => {
                const isCur = item.id === ex.id;
                const solved = state.completedExercises.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      handleSelectExerciseById(item.id);
                      setCatalogOpen(false);
                    }}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-1 transition-colors ${
                      isCur
                        ? 'border-light-primary bg-light-primary-container'
                        : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/60'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono text-light-secondary font-semibold">
                        #{item.number} · {item.difficulty}
                      </span>
                      {solved && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                      )}
                    </div>
                    <span className="text-xs font-semibold text-light-on-surface truncate">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-light-on-surface-variant truncate">
                      {item.concept}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Split-Screen Coding Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
        {/* Left Pane: Problem Spec + Sample Cases + Bloo Hints (5 cols) */}
        <section className="lg:col-span-5 min-w-0 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 sm:p-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${track.id}-${ex.id}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-light-secondary">
                  Stage 4 · {track.name} · {ex.topic} · {ex.concept}
                </span>
                <span className="font-mono text-light-on-surface-variant tabular-nums">
                  #{ex.number} of {exercises.length}
                </span>
              </div>

              <h1 className="font-headline text-[28px] leading-[34px] font-bold text-light-on-surface">
                {ex.title}
              </h1>
              <p className="text-[15px] leading-[24px] text-light-on-surface">
                {ex.description}
              </p>

              <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2 text-[13px]">
                <div>
                  <strong className="text-light-on-surface">
                    Constraints:
                  </strong>{' '}
                  <span className="text-light-on-surface-variant">
                    {ex.constraints}
                  </span>
                </div>
                <div>
                  <strong className="text-light-on-surface">Test Cases:</strong>{' '}
                  <span className="text-light-on-surface-variant">
                    {ex.inputFormat}
                  </span>
                </div>
                <div>
                  <strong className="text-light-on-surface">
                    Expected Output:
                  </strong>{' '}
                  <code className="font-mono text-success font-semibold">
                    {ex.outputFormat}
                  </code>
                </div>
                <div className="pt-2 border-t border-light-outline-variant text-light-on-surface-variant">
                  {ex.sampleExplain}
                </div>
              </div>

              <AnimatePresence>
                {hintLevel > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="p-3 rounded-xl bg-warning-light border border-warning flex items-start gap-2.5"
                  >
                    <Lightbulb className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                    <div className="text-[13px] text-light-on-surface">
                      <strong>Hint {hintLevel}:</strong>{' '}
                      {ex.hints[Math.min(hintLevel - 1, ex.hints.length - 1)]}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-auto pt-4 border-t border-light-outline-variant flex items-center justify-between">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setHintLevel((h) => h + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-warning bg-warning-light text-warning text-sm font-semibold hover:opacity-90"
                >
                  <Lightbulb className="w-4 h-4" />
                  <span>Get Hint</span>
                </motion.button>
                <BlooMascot
                  mood={hintLevel > 0 ? 'thinking' : 'idle'}
                  size={50}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Right Pane: Editable Language Editor + Test Console + AI Evaluation (7 cols) */}
        <section className="lg:col-span-7 min-w-0 flex flex-col gap-4">
          <div className="bg-dark-surface text-dark-on-surface rounded-2xl border border-dark-outline-variant flex flex-col overflow-hidden min-h-[340px] sm:min-h-[360px]">
            <div className="px-4 py-2.5 bg-dark-surface-container-lowest border-b border-dark-outline-variant flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-bloo-sky font-semibold">
                  {track.fileName}
                </span>
                <span className="text-dark-on-surface-variant">
                  · {track.name} Isolated Sandbox
                </span>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleResetDraft}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-dark-outline text-dark-on-surface text-xs font-semibold hover:bg-dark-surface-container whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  disabled={loadingMode !== null}
                  onClick={() => handleEvaluate('run')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-bloo-sky text-bloo-sky text-xs font-semibold hover:bg-dark-surface-container disabled:opacity-50 whitespace-nowrap"
                >
                  {loadingMode === 'run' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span>Run Tests</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  disabled={loadingMode !== null}
                  onClick={() => handleEvaluate('submit')}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-success text-light-on-primary text-xs font-semibold hover:opacity-95 disabled:opacity-50 whitespace-nowrap"
                >
                  {loadingMode === 'submit' && (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  )}
                  <span>Submit for AI Review</span>
                </motion.button>
              </div>
            </div>

            <div className="flex flex-1 overflow-x-auto">
              <div className="py-4 px-3 bg-dark-surface-container-lowest text-dark-outline font-mono text-[13px] text-right select-none leading-relaxed shrink-0">
                {Array.from({ length: lineCount }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                ref={editorRef}
                value={code}
                onChange={(e) => handleCodeChange(e.target.value)}
                spellCheck={false}
                aria-label={`${track.name} Code Editor`}
                className="flex-1 min-w-[240px] bg-dark-surface text-dark-on-surface font-mono text-[13px] p-4 border-0 focus:outline-none resize-none leading-relaxed min-h-[280px] sm:min-h-[300px]"
              />
            </div>
          </div>

          <AnimatePresence>
            {apiError && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="p-4 rounded-xl bg-light-error-container border border-light-error flex items-start gap-2.5 text-[13px] text-light-on-error-container"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{apiError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {lastResult?.status === 'Compilation Error' && (
            <div className="p-4 rounded-xl bg-light-error-container border border-light-error flex items-start gap-2.5 text-[13px] text-light-on-error-container">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Syntax issue detected. Fix the compiler error before running AI
                review.
              </span>
            </div>
          )}

          {/* Output Console & Test Results */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-light-on-surface-variant">
                Sandbox Output &amp; Test Cases
              </span>
              {lastResult ? (
                <motion.span
                  key={`${lastResult.status}-${lastResult.passed}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`font-semibold tabular-nums ${
                    lastResult.status === 'Accepted'
                      ? 'text-success'
                      : 'text-light-error'
                  }`}
                >
                  {lastResult.status} · {lastResult.passed}/{lastResult.total}{' '}
                  Tests Passed
                </motion.span>
              ) : (
                <span className="font-mono text-light-on-surface-variant">
                  Ready
                </span>
              )}
            </div>
            <pre className="font-mono text-[13px] text-light-on-surface bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 overflow-x-auto whitespace-pre-wrap">
              {loadingMode === 'run'
                ? `Running ${track.name} code in isolated sandbox...\nChecking test cases...`
                : loadingMode === 'submit'
                ? 'Analyzing your logic for misconceptions...'
                : lastResult
                ? lastResult.output || lastResult.reason
                : 'Click Run Tests to check visible cases, or Submit for AI Review to inspect misconceptions.'}
            </pre>
          </div>

          {/* Stage 5: Socratic AI Evaluation Card */}
          <AnimatePresence>
            {showEval && lastResult && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className={`bg-light-surface-container-lowest border-2 ${
                  lastResult.status === 'Accepted'
                    ? 'border-success'
                    : lastResult.status === 'Compilation Error'
                    ? 'border-light-error'
                    : 'border-warning'
                } rounded-2xl p-6 flex flex-col gap-4`}
              >
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <BlooMascot
                    mood={
                      lastResult.status === 'Accepted'
                        ? 'celebrating'
                        : lastResult.status === 'Compilation Error'
                        ? 'confused'
                        : lastResult.status === 'Wrong Answer'
                        ? 'concerned'
                        : 'encouraging'
                    }
                    speaking={state.voiceEnabled}
                    size={84}
                  />
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          lastResult.status === 'Accepted'
                            ? 'text-success'
                            : lastResult.status === 'Compilation Error'
                            ? 'text-light-error'
                            : 'text-warning'
                        }`}
                      >
                        {lastResult.category} • {lastResult.passed}/
                        {lastResult.total} Tests Passed
                      </span>
                    </div>
                    <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                      {lastResult.status === 'Accepted'
                        ? `${lastResult.passed}/${lastResult.total} Tests Passed — Logic Verified!`
                        : lastResult.status === 'Compilation Error'
                        ? 'Syntax Issue Detected'
                        : 'Stage 5: Socratic AI Review'}
                    </h2>
                    <p className="text-[13px] text-light-on-surface-variant">
                      {lastResult.reason}
                    </p>
                  </div>
                </div>

                {lastResult.hint && (
                  <div className="p-3 rounded-lg bg-warning-light border border-warning text-[13px] text-light-on-surface">
                    <strong>Socratic Question:</strong> {lastResult.hint}
                  </div>
                )}

                {lastResult.status !== 'Accepted' &&
                  lastResult.status !== 'Compilation Error' && (
                    <div className="flex flex-wrap items-center gap-2">
                      {(
                        [
                          'Why is 6 skipped?',
                          'Show a smaller example',
                          'Let me fix the condition',
                        ] as const
                      ).map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => {
                            if (chip === 'Let me fix the condition') {
                              setShowEval(false);
                              editorRef.current?.focus();
                            } else {
                              setQuickReplyNote(QUICK_FOLLOWUPS[chip]);
                            }
                          }}
                          className="px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low text-xs font-semibold text-light-on-surface hover:border-light-primary transition-colors"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}

                {quickReplyNote && (
                  <p className="p-3 rounded-lg bg-bloo-sky-light border border-bloo-sky text-[13px] text-light-on-surface">
                    {quickReplyNote}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-light-outline-variant">
                  {lastResult.status === 'Accepted' ? (
                    <>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleCompleteLesson}
                        className="px-4 py-2 rounded bg-success text-light-on-primary text-sm font-semibold hover:opacity-95"
                      >
                        Complete Stage 5
                      </motion.button>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectExercise(
                            (activeIdx + 1) % exercises.length
                          )
                        }
                        className="px-4 py-2 rounded border border-light-outline-variant text-sm font-semibold hover:bg-light-surface-container-low transition-colors"
                      >
                        Try Next Exercise
                      </button>
                    </>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setShowEval(false);
                        editorRef.current?.focus();
                      }}
                      className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95"
                    >
                      Fix My Condition
                    </motion.button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      navigate('module', {
                        islandId: ex.islandId,
                        lessonId: ex.lessonId,
                        chapterIndex: 0,
                      })
                    }
                    className="px-4 py-2 rounded border border-light-outline-variant text-sm font-semibold hover:bg-light-surface-container-low transition-colors"
                  >
                    Review Module
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('guide', {
                        guideEnv: guideEnvForExercise,
                        query: `env=${guideEnvForExercise}`,
                      })
                    }
                    className="px-4 py-2 rounded border border-light-outline-variant text-sm font-semibold hover:bg-light-surface-container-low transition-colors"
                  >
                    Revisit Guide
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
