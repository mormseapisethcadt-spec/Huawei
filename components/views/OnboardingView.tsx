'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';
import { ONBOARDING_QUESTIONS } from '@/lib/dcode-data';

export function OnboardingView() {
  const { state, updateState, navigate } = useDCode();
  const step = state.onboardingStep;
  const q = ONBOARDING_QUESTIONS[step] || ONBOARDING_QUESTIONS[0];
  const currentVal = state.onboarding[q.key];

  const handleSelect = (opt: string) => {
    updateState((prev) => ({
      ...prev,
      onboarding: {
        ...prev.onboarding,
        [q.key]: opt,
      },
    }));
  };

  const handleBack = () => {
    if (step > 0) {
      updateState((prev) => ({ ...prev, onboardingStep: prev.onboardingStep - 1 }));
    } else {
      navigate('auth');
    }
  };

  const handleNext = () => {
    if (step < ONBOARDING_QUESTIONS.length - 1) {
      updateState((prev) => ({ ...prev, onboardingStep: prev.onboardingStep + 1 }));
    } else {
      navigate('tutorial');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 bg-light-surface-container-low">
      <div className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col gap-6 overflow-hidden">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-light-primary tabular-nums">
            Question {step + 1} of {ONBOARDING_QUESTIONS.length}
          </span>
          <div className="w-48 h-2 rounded-full bg-light-surface-container overflow-hidden">
            <motion.div
              className="h-full bg-light-primary"
              initial={false}
              animate={{
                width: `${((step + 1) / ONBOARDING_QUESTIONS.length) * 100}%`,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <BlooMascot mood="explaining" size={84} />
              <div className="flex flex-col gap-1">
                <p className="text-[13px] leading-[18px] text-light-on-surface-variant">
                  Let&apos;s find your starting point. Complete a short
                  5-minute diagnostic so we can tailor your first module—no
                  grades, no pressure.
                </p>
                <h1 className="font-headline text-[24px] sm:text-[30px] leading-[30px] sm:leading-[34px] font-bold text-light-on-surface">
                  {q.title}
                </h1>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              {q.opts.map((opt) => {
                const selected = currentVal === opt;
                return (
                  <motion.button
                    key={opt}
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleSelect(opt)}
                    className={`w-full text-left px-4 py-3 rounded border text-[15px] transition-colors duration-150 flex items-center justify-between ${
                      selected
                        ? 'border-light-primary bg-light-primary-container text-light-on-primary-container font-semibold'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span>{opt}</span>
                    {selected && (
                      <motion.span
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-light-primary shrink-0" />
                      </motion.span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between pt-4 border-t border-light-outline-variant">
          <button
            type="button"
            onClick={handleBack}
            className="px-4 py-2 rounded border border-light-outline-variant text-light-on-surface text-sm font-semibold hover:bg-light-surface-container-low"
          >
            Back
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('tutorial')}
              className="px-3 py-2 rounded text-light-on-surface-variant text-sm font-semibold hover:text-light-on-surface"
            >
              Skip
            </button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleNext}
              className="px-6 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95"
            >
              {step === ONBOARDING_QUESTIONS.length - 1 ? 'Meet Bloo' : 'Next'}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
