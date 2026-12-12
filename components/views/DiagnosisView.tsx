'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useDCode } from '@/components/DCodeContext';
import { getDiagnosticQuestions, getLanguageTrack } from '@/lib/dcode-data';

export function DiagnosisView() {
  const { state, updateState, addActivity, navigate } = useDCode();
  const track = getLanguageTrack(state.selectedLanguage);
  const questions = getDiagnosticQuestions(state.selectedLanguage);
  const qIndex = state.diagIndex;
  const q = questions[qIndex] || questions[0];
  const picked = state.diagAnswers[q.id];
  const answeredCount = questions.filter(
    (item) => state.diagAnswers[item.id] !== undefined
  ).length;

  const handlePick = (optIdx: number) => {
    updateState((prev) => ({
      ...prev,
      diagAnswers: {
        ...prev.diagAnswers,
        [q.id]: optIdx,
      },
    }));
  };

  const handleSubmit = () => {
    updateState((prev) => ({
      ...prev,
      diagSubmitted: true,
    }));
    addActivity(`Completed ${track.name} Diagnostic Assessment`, 'Diagnosis');
    navigate('results');
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 bg-light-surface-container-low">
      <div className="w-full max-w-3xl bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 sm:p-6 flex flex-col gap-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-light-secondary tabular-nums">
              Stage 1: Diagnosis · {track.name} · {q.topic} · Question {qIndex + 1}{' '}
              of {questions.length}
            </span>
            <button
              type="button"
              onClick={() => navigate('language')}
              className="font-semibold text-light-primary hover:underline"
            >
              Switch Track
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            {questions.map((item, idx) => {
              const isCurrent = idx === qIndex;
              const isAnswered = state.diagAnswers[item.id] !== undefined;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({ ...prev, diagIndex: idx }))
                  }
                  aria-label={`Jump to question ${idx + 1}${
                    isAnswered ? ' (answered)' : ''
                  }`}
                  className={`w-7 h-7 rounded-full text-xs font-mono font-semibold border transition-colors tabular-nums ${
                    isCurrent
                      ? 'border-light-secondary bg-light-secondary text-light-on-secondary'
                      : isAnswered
                      ? 'border-success bg-success-light text-success'
                      : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-light-primary'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full h-1.5 rounded-full bg-light-surface-container overflow-hidden">
          <motion.div
            className="h-full bg-light-secondary"
            initial={false}
            animate={{
              width: `${((qIndex + 1) / questions.length) * 100}%`,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5"
          >
            <h1 className="font-headline text-[22px] sm:text-[28px] leading-[30px] sm:leading-[34px] font-bold text-light-on-surface">
              {q.prompt}
            </h1>

            <pre className="bg-dark-surface text-dark-on-surface rounded-xl p-4 font-mono text-[13px] overflow-x-auto leading-relaxed">
              {q.code}
            </pre>

            <div className="flex flex-col gap-2.5">
              {q.options.map((opt, i) => {
                const selected = picked === i;
                return (
                  <motion.button
                    key={opt}
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handlePick(i)}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-[15px] transition-colors duration-150 ${
                      selected
                        ? 'border-light-secondary bg-light-secondary-container text-light-on-secondary-container font-semibold'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {opt}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-light-outline-variant">
          <button
            type="button"
            disabled={qIndex === 0}
            onClick={() =>
              updateState((prev) => ({
                ...prev,
                diagIndex: Math.max(0, prev.diagIndex - 1),
              }))
            }
            className="px-4 py-2 rounded border border-light-outline-variant text-sm font-semibold disabled:opacity-40 hover:bg-light-surface-container-low"
          >
            Previous Question
          </button>

          <span className="text-xs text-light-on-surface-variant tabular-nums">
            {answeredCount}/{questions.length} answered
          </span>

          {qIndex < questions.length - 1 ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                updateState((prev) => ({
                  ...prev,
                  diagIndex: Math.min(questions.length - 1, prev.diagIndex + 1),
                }))
              }
              className="px-6 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95"
            >
              Next Question
            </motion.button>
          ) : (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleSubmit}
              className="px-6 py-2 rounded bg-success text-light-on-primary text-sm font-semibold hover:opacity-95"
            >
              Finish Baseline Check
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
