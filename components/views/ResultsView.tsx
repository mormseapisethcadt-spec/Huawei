'use client';

import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';
import { getDiagnosticQuestions, getLanguageTrack } from '@/lib/dcode-data';

export function ResultsView() {
  const { state, updateState, diagnosticSummary, navigate } = useDCode();
  const track = getLanguageTrack(state.selectedLanguage);
  const questions = getDiagnosticQuestions(state.selectedLanguage);
  const { correctCount, total, topicStats, strengths, gaps, recommendedIsland } =
    diagnosticSummary;

  const gapLabel =
    gaps.length <= 1 ? '1 Gap Detected' : `${gaps.length} Gaps Detected`;
  const message =
    gaps.includes('For Loops & Boundaries') || gaps.length <= 1
      ? `You understand basic ${track.name} loop syntax, but loop stop boundaries caused errors on your check. We tailored your next module to focus on For Loop Boundaries.`
      : `You showed solid ${track.name} fundamentals in ${
          strengths.length ? strengths.join(', ') : 'getting started'
        }, while ${gaps.join(' and ')} need targeted review. We tailored your next module to start with ${
          recommendedIsland.title
        }.`;

  const handleStartRecommended = () => {
    const firstLesson = recommendedIsland.lessons[0]?.id || 'for-loops';
    navigate('module', {
      islandId: recommendedIsland.id,
      lessonId: firstLesson,
      chapterIndex: 0,
      query: `island=${recommendedIsland.id}&lesson=${firstLesson}`,
    });
  };

  const handleReview = () => {
    updateState((prev) => ({ ...prev, diagIndex: 0 }));
    navigate('diagnosis');
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 bg-light-surface-container-low">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-4xl bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col gap-6"
      >
        <div className="flex flex-col md:flex-row items-center gap-6">
          <BlooMascot
            mood={correctCount >= 4 ? 'celebrating' : 'encouraging'}
            size={124}
          />
          <div className="flex flex-col gap-2 text-center md:text-left">
            <span className="text-xs font-semibold text-light-secondary tabular-nums">
              Stage 1 → 2 Transition · {track.name} · {correctCount} of {total}{' '}
              Checked · No Grades
            </span>
            <h1 className="font-headline text-[30px] leading-[36px] font-bold text-light-on-surface">
              Baseline Complete — {gapLabel}
            </h1>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant">
              {message}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {questions.map((q, i) => {
            const ok = topicStats[q.topic];
            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.18 }}
                className={`p-3 rounded-lg border flex items-center justify-between gap-2 ${
                  ok
                    ? 'border-success bg-success-light'
                    : 'border-warning bg-warning-light'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-light-on-surface">
                    {q.topic}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      ok ? 'text-success' : 'text-warning'
                    }`}
                  >
                    {ok ? 'Mastered' : 'Gap Detected'}
                  </span>
                </div>
                {ok ? (
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-warning shrink-0" />
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="p-5 rounded-xl bg-light-primary-container border border-light-primary flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-light-primary">
              Stage 2 · Recommended Next Module
            </span>
            <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
              {recommendedIsland.title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleStartRecommended}
              className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 whitespace-nowrap"
            >
              Start Module
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('world')}
              className="px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
            >
              Enter Learning World
            </motion.button>
            <button
              type="button"
              onClick={handleReview}
              className="px-4 py-2.5 rounded text-sm font-semibold text-light-primary hover:bg-light-surface-container-lowest whitespace-nowrap"
            >
              Retake Check
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
