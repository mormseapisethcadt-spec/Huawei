'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Play, Lightbulb, Gem, RotateCcw } from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';

export function TutorialView() {
  const { state, updateState, navigate } = useDCode();
  const moved = state.tutorialDemoMoved;

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 bg-light-surface-container-low">
      <div className="w-full max-w-3xl bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-light-primary">
            Interactive Tour · 5-Stage Adaptive Learning Cycle
          </span>
          <button
            type="button"
            onClick={() => navigate('language')}
            className="text-sm font-semibold text-light-on-surface-variant hover:text-light-on-surface"
          >
            Skip Tour
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 flex flex-col gap-4">
            <h1 className="font-headline text-[30px] leading-[36px] font-bold text-light-on-surface">
              How DCode turns theory into logic
            </h1>
            <p className="text-[15px] leading-[24px] text-light-on-surface-variant">
              DCode guides you through{' '}
              <strong>
                Diagnosis → Module Delivery → Guided Practice → Independent
                Exercises → AI-Driven Evaluation
              </strong>
              . Instead of handing out instant answers, our Socratic AI asks
              targeted questions to help you spot logic bugs yourself.
            </p>
            <pre className="bg-dark-surface text-dark-on-surface rounded p-4 font-mono text-[13px]">
              bloo_step_forward();
            </pre>

            <div className="flex flex-wrap gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  updateState((prev) => ({
                    ...prev,
                    tutorialDemoMoved: !prev.tutorialDemoMoved,
                  }))
                }
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold inline-flex items-center gap-1.5 hover:opacity-95"
              >
                {moved ? (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset Position</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Run Step</span>
                  </>
                )}
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  updateState((prev) => ({ ...prev, tutorialHintShown: true }))
                }
                className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-light-surface-container-low"
              >
                <Lightbulb className="w-4 h-4 text-warning" />
                <span>Try Socratic Hint</span>
              </motion.button>
            </div>

            <AnimatePresence>
              {state.tutorialHintShown && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="p-3 rounded bg-warning-light border border-warning text-light-on-surface text-[13px]"
                >
                  <strong>Bloo&apos;s Question:</strong> Notice where x starts
                  (0). What happens to my tile position after running
                  bloo_step_forward() once?
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-full md:w-72 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-4 flex flex-col items-center gap-3">
            <div className="relative grid grid-cols-3 gap-2 w-full">
              <div className="h-20 rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center">
                <span className="font-mono text-[13px] text-light-on-surface-variant">
                  0
                </span>
              </div>
              <div className="h-20 rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center">
                <span className="font-mono text-[13px] text-light-on-surface-variant">
                  1
                </span>
              </div>
              <div className="h-20 rounded bg-ruby-light border border-ruby flex items-center justify-center">
                <Gem className="w-7 h-7 text-ruby" />
              </div>

              <motion.div
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 flex items-center justify-center"
                style={{ width: '33.333%' }}
                animate={{ left: moved ? '33.333%' : '0%' }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <BlooMascot
                  mood={moved ? 'celebrating' : 'waving'}
                  size={56}
                />
              </motion.div>
            </div>
            <span className="font-mono text-[13px] text-light-on-surface-variant tabular-nums">
              x = {moved ? 1 : 0}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => navigate('onboarding')}
            className="px-4 py-2 rounded border border-light-outline-variant text-sm font-semibold hover:bg-light-surface-container-low"
          >
            Back
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('language')}
            className="px-6 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95"
          >
            Choose Language
          </motion.button>
        </div>
      </div>
    </div>
  );
}
