'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, PlayCircle, Check, Code2 } from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';
import {
  getIslandsForLanguage,
  getChaptersForLesson,
  getLanguageTrack,
  getExercisesForLanguage,
} from '@/lib/dcode-data';

export function ModuleView() {
  const { state, updateState, navigate } = useDCode();
  const track = getLanguageTrack(state.selectedLanguage);
  const islands = getIslandsForLanguage(state.selectedLanguage);
  const trackExercises = getExercisesForLanguage(state.selectedLanguage);

  const islandId = state.activeIslandId || 'loops';
  const island = islands.find((i) => i.id === islandId) || islands[3];
  const lessonId =
    state.activeLessonId || island.lessons[0]?.id || 'for-loops';
  const lesson =
    island.lessons.find((l) => l.id === lessonId) || island.lessons[0];

  const alignedExercise =
    trackExercises.find(
      (ex) => ex.islandId === island.id && ex.lessonId === lesson.id
    ) || trackExercises.find((ex) => ex.islandId === island.id);

  const chapters = getChaptersForLesson(
    island.id,
    lesson.id,
    state.selectedLanguage
  );
  const activeIdx = Math.min(state.activeChapterIndex, chapters.length - 1);
  const ch = chapters[activeIdx] || chapters[0];

  const [visited, setVisited] = useState<number[]>([0]);

  const selectChapter = (idx: number) => {
    setVisited((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    updateState((prev) => ({ ...prev, activeChapterIndex: idx }));
  };

  const cpKey = `${lesson.id}-ch-${activeIdx}`;
  const cpPicked = state.checkpointAnswers[cpKey];

  const handleCheckpoint = (optIdx: number) => {
    updateState((prev) => ({
      ...prev,
      checkpointAnswers: {
        ...prev.checkpointAnswers,
        [cpKey]: optIdx,
      },
    }));
  };

  const lessonHeading =
    lesson.id === 'for-loops'
      ? `Understanding Loop Boundaries in ${track.name}`
      : lesson.title;
  const progressPct = Math.min(100, (visited.length / chapters.length) * 100);

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-6 flex flex-col gap-5">
      {/* Contextual Module Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('world')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Learning Map</span>
          </button>
          <div>
            <span className="text-xs font-semibold text-light-secondary tabular-nums">
              Stage 2: Module Delivery · {track.name} · {island.title} · Chapter{' '}
              {activeIdx + 1} of {chapters.length}
            </span>
            <h1 className="font-headline text-[26px] sm:text-[30px] leading-[34px] font-bold text-light-on-surface">
              {lessonHeading}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              Module progress
            </span>
            <div className="w-36 h-2 rounded-full bg-light-surface-container overflow-hidden">
              <motion.div
                className="h-full bg-light-secondary"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              />
            </div>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              navigate('practice', {
                islandId: island.id,
                lessonId: lesson.id,
                exerciseId: alignedExercise?.id,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
          >
            <Code2 className="w-4 h-4 text-light-primary" />
            <span>Practice Lesson</span>
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              navigate('guide', {
                guideEnv: island.guideEnv,
                query: `env=${island.guideEnv}`,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-tertiary text-light-on-tertiary text-sm font-semibold hover:opacity-95 whitespace-nowrap"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Stage 3: Guided Practice</span>
          </motion.button>
        </div>
      </div>

      {/* Sidebar + Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chapter Sidebar (3 cols) */}
        <aside className="lg:col-span-3 min-w-0 bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-3 flex flex-col gap-1">
          <span className="px-2.5 py-1.5 text-xs font-semibold text-light-on-surface-variant">
            Module Chapters
          </span>
          {chapters.map((c, idx) => {
            const isAct = idx === activeIdx;
            const isVis = visited.includes(idx);
            return (
              <button
                key={c.title}
                type="button"
                onClick={() => selectChapter(idx)}
                className={`relative z-0 w-full text-left px-3 py-2 rounded text-[13px] flex items-center justify-between gap-2 transition-colors duration-150 ${
                  isAct
                    ? 'text-light-on-primary font-semibold'
                    : 'text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {isAct && (
                  <motion.span
                    layoutId="module-chapter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded bg-light-primary -z-10"
                  />
                )}
                <span>{c.title}</span>
                {!isAct && isVis && (
                  <Check className="w-4 h-4 text-success shrink-0" />
                )}
              </button>
            );
          })}
        </aside>

        {/* Chapter Body (9 cols) */}
        <article className="lg:col-span-9 min-w-0 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 sm:p-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lesson.id}-${activeIdx}`}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-light-outline-variant">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-light-secondary">
                    Learning Objectives
                  </span>
                  <ul className="list-disc list-inside text-[13px] text-light-on-surface-variant space-y-0.5">
                    {ch.objectives.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div className="px-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant text-[13px] text-light-on-surface-variant">
                  <strong className="text-light-on-surface">
                    Prerequisites:
                  </strong>{' '}
                  {ch.prereq}
                </div>
              </div>

              <h2 className="font-headline text-[26px] leading-[32px] font-bold text-light-on-surface">
                {ch.title}
              </h2>
              {ch.intro && (
                <p className="text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
                  {ch.intro}
                </p>
              )}
              <p className="text-[15px] leading-[24px] text-light-on-surface max-w-prose">
                {ch.body}
              </p>

              {ch.syntax && (
                <>
                  <pre className="bg-dark-surface text-dark-on-surface rounded-xl p-4 font-mono text-[13px] overflow-x-auto">
                    {ch.syntax}
                  </pre>
                  {ch.annotations && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {ch.annotations.map((a, idx) => (
                        <motion.div
                          key={a.code}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05, duration: 0.2 }}
                          className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1"
                        >
                          <code className="font-mono text-[13px] text-light-primary font-semibold">
                            {a.code}
                          </code>
                          <span className="text-[13px] text-light-on-surface-variant">
                            {a.desc}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {ch.code && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <pre className="md:col-span-2 min-w-0 bg-dark-surface text-dark-on-surface rounded-xl p-4 font-mono text-[13px] overflow-x-auto">
                    {ch.code}
                  </pre>
                  <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-light-on-surface-variant">
                      Expected Output
                    </span>
                    <pre className="font-mono text-[13px] text-success font-semibold whitespace-pre-wrap">
                      {ch.output}
                    </pre>
                  </div>
                </div>
              )}

              {ch.traceTable && (
                <div className="overflow-x-auto border border-light-outline-variant rounded-xl">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-light-surface-container-low border-b border-light-outline-variant text-xs font-semibold text-light-on-surface">
                      <tr>
                        <th className="p-3">Step</th>
                        <th className="p-3">i</th>
                        <th className="p-3">Condition</th>
                        <th className="p-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant font-mono text-[13px] tabular-nums">
                      {ch.traceTable.map((r) => (
                        <tr key={r.pass}>
                          <td className="p-3 font-body">{r.pass}</td>
                          <td className="p-3">{r.i}</td>
                          <td className="p-3">{r.cond}</td>
                          <td className="p-3 font-body">{r.action}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {ch.mistakes && (
                <div className="flex flex-col gap-4">
                  {ch.mistakes.map((m) => (
                    <div
                      key={m.title}
                      className="border border-light-outline-variant rounded-xl p-4 flex flex-col gap-3"
                    >
                      <h3 className="text-[16px] font-semibold text-light-on-surface">
                        {m.title}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 rounded-lg bg-light-error-container border border-light-error">
                          <span className="text-xs font-semibold text-light-error">
                            Incorrect
                          </span>
                          <pre className="mt-1 font-mono text-[13px] text-light-on-error-container overflow-x-auto">
                            {m.bad}
                          </pre>
                        </div>
                        <div className="p-3 rounded-lg bg-success-light border border-success">
                          <span className="text-xs font-semibold text-success">
                            Corrected
                          </span>
                          <pre className="mt-1 font-mono text-[13px] text-light-on-surface overflow-x-auto">
                            {m.good}
                          </pre>
                        </div>
                      </div>
                      <p className="px-3 py-2 rounded bg-warning-light text-warning text-[13px]">
                        <strong>Reminder:</strong> {m.note}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {ch.callout && (
                <div
                  className={`p-4 rounded-xl text-[13px] text-light-on-surface ${
                    ch.callout.tone === 'success'
                      ? 'bg-success-light border border-success'
                      : 'bg-light-primary-container border border-light-primary'
                  }`}
                >
                  {ch.callout.text}
                </div>
              )}

              {ch.checkpoint && (
                <div className="p-5 rounded-2xl bg-light-secondary-container border border-light-secondary flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-light-secondary">
                      Interactive Knowledge Checkpoint
                    </span>
                    <BlooMascot
                      mood={
                        cpPicked === ch.checkpoint.correct
                          ? 'celebrating'
                          : 'idle'
                      }
                      size={52}
                    />
                  </div>
                  <p className="text-[16px] font-semibold text-light-on-surface">
                    {ch.checkpoint.question}
                  </p>
                  <pre className="bg-dark-surface text-dark-on-surface rounded-lg p-3 font-mono text-[13px] overflow-x-auto">
                    {ch.checkpoint.code}
                  </pre>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ch.checkpoint.options.map((opt, idx) => (
                      <motion.button
                        key={opt}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleCheckpoint(idx)}
                        className={`px-3.5 py-2.5 rounded border font-mono text-[13px] text-left transition-colors ${
                          cpPicked === idx
                            ? 'border-light-secondary bg-light-surface-container-lowest font-semibold ring-2 ring-light-secondary/20'
                            : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                        }`}
                      >
                        {opt}
                      </motion.button>
                    ))}
                  </div>
                  <AnimatePresence>
                    {cpPicked !== undefined && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 26,
                        }}
                        className={`p-3 rounded border text-[13px] ${
                          cpPicked === ch.checkpoint.correct
                            ? 'bg-success-light border-success text-light-on-surface'
                            : 'bg-light-error-container border-light-error text-light-on-error-container'
                        }`}
                      >
                        <strong>
                          {cpPicked === ch.checkpoint.correct
                            ? 'Correct!'
                            : 'Not quite:'}
                        </strong>{' '}
                        {ch.checkpoint.explain}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={activeIdx === 0}
                  onClick={() => selectChapter(Math.max(0, activeIdx - 1))}
                  className="px-4 py-2 rounded border border-light-outline-variant text-sm font-semibold disabled:opacity-40 hover:bg-light-surface-container-low transition-colors"
                >
                  Previous Chapter
                </button>
                {activeIdx < chapters.length - 1 ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      selectChapter(Math.min(chapters.length - 1, activeIdx + 1))
                    }
                    className="px-5 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95"
                  >
                    Next Chapter
                  </motion.button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() =>
                        navigate('practice', {
                          islandId: island.id,
                          lessonId: lesson.id,
                          exerciseId: alignedExercise?.id,
                        })
                      }
                      className="px-4 py-2 rounded border border-light-primary text-light-primary text-sm font-semibold hover:bg-light-primary-container"
                    >
                      Practice: {alignedExercise?.title || lesson.title}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() =>
                        navigate('guide', {
                          guideEnv: island.guideEnv,
                          query: `env=${island.guideEnv}`,
                        })
                      }
                      className="px-5 py-2 rounded bg-light-tertiary text-light-on-tertiary text-sm font-semibold hover:opacity-95"
                    >
                      Start Stage 3: Guided Practice
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </article>
      </div>
    </div>
  );
}
