'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  Sparkles,
  HeartHandshake,
  Code2,
  ArrowLeftRight,
  Volume2,
  Compass,
} from 'lucide-react';
import { BlooMascot, BlooMood } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';

interface AboutBlooModalProps {
  open: boolean;
  onClose: () => void;
}

const EXPRESSION_PRESETS: {
  mood: BlooMood;
  label: string;
  quote: string;
  context: string;
}[] = [
  {
    mood: 'neutral',
    label: 'Neutral',
    quote: "Hi! I'm Bloo. Ready to trace your next program together?",
    context: 'Calm baseline presence while you read problem statements.',
  },
  {
    mood: 'happy',
    label: 'Happy',
    quote: 'Every test case you verify sharpens your engineering instincts!',
    context: 'Appears when your logic clicks and progress milestones unlock.',
  },
  {
    mood: 'thinking',
    label: 'Thinking',
    quote: 'Let us inspect each loop boundary step by step before guessing.',
    context: 'Active during code tracing, diagnostics, and hint analysis.',
  },
  {
    mood: 'confused',
    label: 'Confused',
    quote: 'Hmm, that syntax token looks unexpected—let us check the compiler cue.',
    context: 'Signals a syntax or unexpected input without judgment.',
  },
  {
    mood: 'encouraging',
    label: 'Encouraging',
    quote: 'Mistakes are just data! What happens if we trace i = 0 first?',
    context: 'Guides Socratic reflection during Practice and Diagnostic checks.',
  },
  {
    mood: 'celebrating',
    label: 'Celebrating',
    quote: 'All tests passed! Your mental model matched the execution trace.',
    context: 'Celebrates completed labs, islands, and mastery milestones.',
  },
  {
    mood: 'explaining',
    label: 'Explaining',
    quote: 'Notice how the condition is checked before each loop body runs.',
    context: 'Points toward key lines in Modules and Interactive Guides.',
  },
  {
    mood: 'concerned',
    label: 'Concerned',
    quote: 'A boundary test failed—take a breath and let us isolate why together.',
    context: 'Gentle, non-punitive support whenever tests fail.',
  },
  {
    mood: 'idle',
    label: 'Idle',
    quote: 'Floating by whenever you want a hint or an execution trace.',
    context: 'Subtle floating and blinking while waiting in your workspace.',
  },
];

const PALETTE_SWATCHES = [
  { hex: '#69B9F4', name: 'Sky Blue', role: 'Primary Body' },
  { hex: '#246BA9', name: 'Deep Blue', role: 'Secondary Structure' },
  { hex: '#142A43', name: 'Dark Navy', role: 'Digital Facial Screen' },
  { hex: '#A9E8FF', name: 'Light Cyan', role: 'Illuminated Eyes' },
  { hex: '#F2BD59', name: 'Warm Gold', role: 'Achievements' },
  { hex: '#287A50', name: 'Emerald', role: 'Success Indicators' },
  { hex: '#B43B4D', name: 'Ruby', role: 'Gentle Error Cues' },
];

const LOGIC_REPRESENTATIONS = [
  {
    concept: 'Variables',
    behavior: 'Carries labeled value boxes so memory updates stay visible.',
  },
  {
    concept: 'Conditions',
    behavior: 'Pauses at logic gates and chooses branches from real expressions.',
  },
  {
    concept: 'Loops',
    behavior: 'Steps forward tile by tile on each iteration until termination.',
  },
  {
    concept: 'Arrays',
    behavior: 'Navigates indexed memory slots sequentially without off-by-one slips.',
  },
  {
    concept: 'Functions',
    behavior: 'Executes reusable action routines when invoked with inputs.',
  },
  {
    concept: 'Nested Loops',
    behavior: 'Traverses 2D coordinate grids row by row and column by column.',
  },
];

export function AboutBlooModal({ open, onClose }: AboutBlooModalProps) {
  const { state, speak, navigate } = useDCode();
  const [previewMood, setPreviewMood] = useState<BlooMood>('welcoming');
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [isSpeakingDemo, setIsSpeakingDemo] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activePreset =
    EXPRESSION_PRESETS.find((p) => p.mood === previewMood) ??
    EXPRESSION_PRESETS[0];

  const handleSelectMood = (mood: BlooMood, quote: string) => {
    setPreviewMood(mood);
    if (state.voiceEnabled) {
      setIsSpeakingDemo(true);
      speak(quote);
      window.setTimeout(() => setIsSpeakingDemo(false), 1800);
    }
  };

  const handleGreet = () => {
    setIsSpeakingDemo(true);
    setPreviewMood('waving');
    speak(
      "Hi! I'm Bloo, your programming companion on DCode. Let's explore code logic step by step!"
    );
    window.setTimeout(() => setIsSpeakingDemo(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-dark-surface-container-lowest/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-bloo-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl shadow-xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
          >
            {/* Top Bar */}
            <div className="px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-bloo-sky-light border border-bloo-sky/40">
                  <Sparkles className="w-4 h-4 text-light-primary" />
                </span>
                <div>
                  <h2
                    id="about-bloo-title"
                    className="font-headline text-lg font-bold text-light-on-surface"
                  >
                    Meet Bloo — Your DCode Companion
                  </h2>
                  <p className="text-xs text-light-on-surface-variant">
                    Curious, supportive, and built to make programming logic visible
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close About Bloo dialog"
                className="w-8 h-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface hover:border-light-primary inline-flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto flex flex-col gap-6">
              {/* Hero Interactive Preview + Identity */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                <div className="md:col-span-5 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col items-center justify-between gap-4">
                  <div className="w-full flex items-center justify-between text-xs text-light-on-surface-variant">
                    <span className="font-semibold text-light-primary uppercase tracking-wider">
                      Live Mascot
                    </span>
                    <span className="font-mono capitalize">{previewMood}</span>
                  </div>

                  <div className="py-2 flex items-center justify-center">
                    <BlooMascot
                      mood={previewMood}
                      size={124}
                      animate
                      speaking={isSpeakingDemo}
                      facing={facing}
                    />
                  </div>

                  <div className="w-full flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setFacing((f) => (f === 'right' ? 'left' : 'right'))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-xs font-semibold text-light-on-surface hover:border-light-primary transition-colors"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5 text-light-primary" />
                      <span>Turn {facing === 'right' ? 'Left' : 'Right'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleGreet}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95 transition-opacity"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Wave &amp; Greet</span>
                    </button>
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col justify-between gap-4">
                  <div className="rounded-xl border border-light-outline-variant bg-light-primary-container/45 p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-light-primary">
                      <HeartHandshake className="w-4 h-4" />
                      <span>Identity &amp; Core Philosophy</span>
                    </div>
                    <p className="text-sm text-light-on-surface leading-relaxed">
                      Bloo is a small, futuristic sky-blue robot designed as an{' '}
                      <strong>intelligent programming learning companion</strong>.
                      Rather than acting as a generic chatbot avatar, Bloo makes
                      abstract logic visible—stepping through loops, inspecting
                      conditions, and encouraging curiosity without ever shaming
                      mistakes.
                    </p>
                  </div>

                  <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-light-on-surface-variant">
                      Current Expression ({activePreset.label})
                    </span>
                    <p className="text-sm font-medium text-light-on-surface">
                      &ldquo;{activePreset.quote}&rdquo;
                    </p>
                    <p className="text-xs text-light-on-surface-variant">
                      {activePreset.context}
                    </p>
                  </div>
                </div>
              </div>

              {/* Expression Explorer */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
                    9 Non-Punitive Facial Expressions
                  </span>
                  <span className="text-xs text-light-on-surface-variant">
                    Click any mood to preview Bloo
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {EXPRESSION_PRESETS.map((item) => {
                    const selected = previewMood === item.mood;
                    return (
                      <button
                        key={item.mood}
                        type="button"
                        onClick={() => handleSelectMood(item.mood, item.quote)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                          selected
                            ? 'bg-light-primary text-light-on-primary border-light-primary'
                            : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* How Bloo Embodies Code */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
                  <Code2 className="w-3.5 h-3.5 text-light-primary" />
                  <span>Visual Embodiment of Programming Logic</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {LOGIC_REPRESENTATIONS.map((item) => (
                    <div
                      key={item.concept}
                      className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-3 flex flex-col gap-1"
                    >
                      <span className="text-xs font-bold text-light-primary">
                        {item.concept}
                      </span>
                      <span className="text-xs text-light-on-surface-variant leading-relaxed">
                        {item.behavior}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Color Identity */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
                  Bloo Color Identity
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                  {PALETTE_SWATCHES.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-2 flex flex-col gap-1.5"
                    >
                      <span
                        className="w-full h-5 rounded border border-black/10"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="font-mono text-[11px] font-semibold text-light-on-surface">
                        {swatch.hex}
                      </span>
                      <span className="text-[11px] text-light-on-surface-variant leading-tight">
                        {swatch.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-6 py-3.5 border-t border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-light-on-surface-variant">
                Bloo adapts alongside you from Diagnosis to AI Review.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-xs font-semibold text-light-on-surface hover:bg-light-surface-container"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('guide');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-light-primary text-light-on-primary text-xs font-semibold hover:opacity-95"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Trace Code with Bloo</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
