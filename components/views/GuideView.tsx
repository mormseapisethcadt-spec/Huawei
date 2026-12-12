'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  StepForward,
  Play,
  Pause,
  RotateCcw,
  Info,
  Gem,
  Trees,
  Flower2,
  Zap,
  BatteryCharging,
  Lightbulb,
} from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';
import { getLanguageTrack, getSyntaxProfile } from '@/lib/dcode-data';

type GuideEnv = 'loops' | 'variables' | 'conditions' | 'arrays';

const GUIDED_HINTS = [
  'Hint 1: Run the code first. What is the last number shown in the output?',
  'Hint 2: Check the upper boundary expression. Does it still run when the counter reaches 5?',
  'Concept Reminder: Switch from an exclusive bound to an inclusive bound when you want the stop value included.',
];

export function GuideView() {
  const { state, updateState, speak, navigate } = useDCode();
  const track = getLanguageTrack(state.selectedLanguage);
  const profile = getSyntaxProfile(state.selectedLanguage);
  const env = state.activeGuideEnv || 'loops';
  const [playing, setPlaying] = useState(false);
  const [hintTier, setHintTier] = useState(0);

  const [loopsState, setLoopsState] = useState({
    inclusive: false,
    step: 0,
    x: 0,
    i: 1,
    output: '',
  });
  const [varsState, setVarsState] = useState({
    step: 0,
    score: '?',
    lives: '?',
    bonus: '?',
  });
  const [condState, setCondState] = useState({
    energy: 70,
    step: 0,
    branch: 'none' as 'none' | 'left' | 'right',
    output: '',
  });
  const [arrState, setArrState] = useState({
    step: 0,
    idx: 0,
    vals: [10, 20, 30, 40, 50],
    sum: 0,
  });

  const resetEnv = useCallback(
    (
      targetEnv: GuideEnv = env,
      overrideInclusive?: boolean,
      overrideEnergy?: number
    ) => {
      setPlaying(false);
      if (targetEnv === 'loops') {
        setLoopsState((prev) => ({
          inclusive: overrideInclusive ?? prev.inclusive,
          step: 0,
          x: 0,
          i: 1,
          output: '',
        }));
      } else if (targetEnv === 'variables') {
        setVarsState({ step: 0, score: '?', lives: '?', bonus: '?' });
      } else if (targetEnv === 'conditions') {
        setCondState((prev) => ({
          energy: overrideEnergy ?? prev.energy,
          step: 0,
          branch: 'none',
          output: '',
        }));
      } else if (targetEnv === 'arrays') {
        setArrState({
          step: 0,
          idx: 0,
          vals: [10, 20, 30, 40, 50],
          sum: 0,
        });
      }
    },
    [env]
  );

  const targetLimit = loopsState.inclusive ? 5 : 4;
  const isFinished =
    (env === 'loops' && loopsState.x >= targetLimit && loopsState.step > targetLimit * 2) ||
    (env === 'variables' && varsState.step >= 4) ||
    (env === 'conditions' && condState.step >= 3) ||
    (env === 'arrays' && arrState.step >= 5);

  const isActivelyPlaying = playing && !isFinished;

  const stepEnv = useCallback(() => {
    if (env === 'loops') {
      setLoopsState((s) => {
        const limit = s.inclusive ? 5 : 4;
        if (s.step === 0) {
          return { ...s, step: 1, i: 1, x: 0, output: '' };
        }
        if (s.x < limit && s.step % 2 === 1) {
          return { ...s, step: s.step + 1 };
        }
        if (s.x < limit && s.step % 2 === 0) {
          const printed = s.x + 1;
          const nextOut = s.output ? `${s.output} ${printed}` : `${printed}`;
          return {
            ...s,
            x: printed,
            i: printed + 1,
            step: s.step + 1,
            output: nextOut,
          };
        }
        return { ...s, step: s.step + 1 };
      });
    } else if (env === 'variables') {
      setVarsState((s) => {
        const nextStep = Math.min(4, s.step + 1);
        return {
          step: nextStep,
          score: nextStep >= 4 ? '15' : nextStep >= 1 ? '10' : '?',
          lives: nextStep >= 2 ? '3' : '?',
          bonus: nextStep >= 3 ? '5' : '?',
        };
      });
    } else if (env === 'conditions') {
      setCondState((s) => {
        const nextStep = Math.min(3, s.step + 1);
        const branch =
          nextStep >= 2 ? (s.energy >= 50 ? 'left' : 'right') : 'none';
        const output =
          nextStep === 3
            ? s.energy >= 50
              ? 'Boost Ready!'
              : 'Recharge Needed'
            : '';
        return { ...s, step: nextStep, branch, output };
      });
    } else if (env === 'arrays') {
      setArrState((s) => {
        if (s.step < 5) {
          const idx = s.step;
          return {
            ...s,
            idx,
            sum: s.sum + s.vals[idx],
            step: s.step + 1,
          };
        }
        return s;
      });
    }
  }, [env]);

  useEffect(() => {
    if (!isActivelyPlaying) return;
    const id = setInterval(() => {
      stepEnv();
    }, 620);
    return () => clearInterval(id);
  }, [isActivelyPlaying, stepEnv]);

  let title = 'Print Numbers 1 Through 5';
  let stepBadge = 'Step 0';
  let codeLines: string[] = [];
  let activeLine = -1;
  let explanation = '';
  let traceCards: { label: string; value: string; colorClass?: string }[] = [];

  if (env === 'loops') {
    const s = loopsState;
    const opLabel = s.inclusive ? track.fixedOpLabel : track.starterOpLabel;
    title = `Print Numbers 1 Through 5 (${track.name})`;
    stepBadge = `Step ${s.step}`;
    codeLines = s.inclusive
      ? track.guideFixedLines
      : track.guideStarterLines;
    activeLine = 0;
    explanation = `Run the starter loop (${track.starterOpLabel}) first and watch what the last printed number is.`;
    if (s.step === 1) {
      activeLine = 0;
      explanation = `Initialized counter at 1 in ${track.name}. Testing upper bound (${opLabel}).`;
    } else if (s.x < targetLimit && s.step % 2 === 0) {
      activeLine = 0;
      explanation = `Bound check for i = ${s.i} is true — entering loop body.`;
    } else if (s.x > 0 && s.x <= targetLimit && s.step % 2 === 1 && !isFinished) {
      activeLine = Math.min(1, codeLines.length - 1);
      explanation = `Printed ${s.x}. Output so far: ${s.output}.`;
    } else if (isFinished) {
      activeLine = codeLines.length - 1;
      explanation = s.inclusive
        ? `Inclusive bound finished cleanly after printing 1 2 3 4 5 in ${track.name}!`
        : `Exclusive bound stopped at 4 and skipped 5! Switch to ${track.fixedOpLabel}.`;
    }
    traceCards = [
      { label: 'Counter i', value: String(s.i), colorClass: 'text-light-primary' },
      { label: 'Boundary', value: opLabel.replace(/\s*\(.*?\)/, ''), colorClass: 'text-light-secondary text-sm' },
      { label: 'Output', value: s.output || '—', colorClass: 'text-success text-sm' },
    ];
  } else if (env === 'variables') {
    const s = varsState;
    title = `Variables — Labeled Memory Boxes (${track.name})`;
    stepBadge = `Step ${s.step} / 4`;
    codeLines = profile.variablesLines;
    activeLine = s.step > 0 ? Math.min(s.step - 1, codeLines.length - 1) : -1;
    explanation =
      s.step === 4
        ? 'score read 10 + 5 and stored 15 back into the score box.'
        : s.step > 0
        ? `Executed line ${s.step}: ${codeLines[Math.min(s.step - 1, codeLines.length - 1)]}`
        : `Step through each ${track.name} assignment to watch memory update.`;
    traceCards = [
      { label: 'score', value: s.score, colorClass: 'text-warning' },
      { label: 'lives', value: s.lives, colorClass: 'text-light-primary' },
      { label: 'bonus', value: s.bonus, colorClass: 'text-light-secondary' },
    ];
  } else if (env === 'conditions') {
    const s = condState;
    title = `Conditions — Branching Logic Gate (${track.name})`;
    stepBadge = `Step ${s.step} / 3`;
    codeLines = profile.conditionsLines(s.energy);
    if (s.step === 1) activeLine = 0;
    else if (s.step === 2) activeLine = Math.min(1, codeLines.length - 1);
    else if (s.step === 3) {
      activeLine =
        s.energy >= 50
          ? Math.min(2, codeLines.length - 1)
          : Math.min(4, codeLines.length - 1);
    }
    explanation = s.output
      ? `Executed ${s.branch === 'left' ? 'True' : 'False'} branch: "${s.output}"`
      : 'Adjust the Bloo Energy slider and step through the branching gate.';
    traceCards = [
      { label: 'energy', value: String(s.energy), colorClass: 'text-light-primary' },
      {
        label: 'Branch',
        value:
          s.branch === 'none' ? '—' : s.branch === 'left' ? 'True' : 'False',
        colorClass: 'text-light-secondary',
      },
      { label: 'Output', value: s.output || '—', colorClass: 'text-success text-sm' },
    ];
  } else {
    const s = arrState;
    title = `${profile.arraysLabel} — Indexed Slots (${track.name})`;
    stepBadge = `Index ${s.idx}`;
    codeLines = profile.arraysLines;
    activeLine = s.step > 0 ? Math.min(3, codeLines.length - 1) : -1;
    explanation =
      s.step > 0
        ? `Added element ${s.idx} (${s.vals[s.idx]}) to sum -> ${s.sum}.`
        : `Step through the ${track.name} collection to see each element read.`;
    traceCards = [
      { label: 'Index i', value: String(s.idx), colorClass: 'text-light-primary' },
      { label: 'arr[i]', value: String(s.vals[s.idx]), colorClass: 'text-light-secondary' },
      { label: 'sum', value: String(s.sum), colorClass: 'text-success' },
    ];
  }

  useEffect(() => {
    if (explanation) {
      speak(explanation);
    }
  }, [explanation, speak]);

  const switchEnv = (nextEnv: GuideEnv) => {
    setPlaying(false);
    updateState((prev) => ({ ...prev, activeGuideEnv: nextEnv }));
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/guide?env=${nextEnv}`);
    }
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-6 flex flex-col gap-5 flex-1">
      {/* Contextual Guide Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('module')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Module</span>
          </button>
          <div>
            <span className="text-xs font-semibold text-light-tertiary">
              Stage 3: Guided Practice · {track.name} Loop Boundaries
            </span>
            <h1 className="font-headline text-[26px] sm:text-[30px] leading-[34px] font-bold text-light-on-surface">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Guide environments"
            className="inline-flex flex-wrap items-center bg-light-surface-container-low border border-light-outline-variant rounded-lg p-1 gap-1 max-w-full"
          >
            {(
              [
                ['loops', 'For Loops'],
                ['variables', 'Variables'],
                ['conditions', 'Conditions'],
                ['arrays', 'Arrays'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => switchEnv(key)}
                className={`relative z-0 px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                  env === key
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {env === key && (
                  <motion.span
                    layoutId="guide-env-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded bg-light-surface-container-lowest border border-light-outline-variant -z-10"
                  />
                )}
                {label}
              </button>
            ))}
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('practice')}
            className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold inline-flex items-center gap-1.5 hover:opacity-95 whitespace-nowrap"
          >
            <span>Stage 4: Practice Lab</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Execution Controls & Parameter Bar */}
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {env === 'loops' && (
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-light-on-surface">
              <span>Stop Condition:</span>
              <button
                type="button"
                onClick={() => resetEnv('loops', false)}
                className={`px-3 py-1 rounded border font-mono text-xs transition-colors ${
                  !loopsState.inclusive
                    ? 'bg-warning-light border-warning text-warning'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                {track.starterOpLabel}
              </button>
              <button
                type="button"
                onClick={() => resetEnv('loops', true)}
                className={`px-3 py-1 rounded border font-mono text-xs transition-colors ${
                  loopsState.inclusive
                    ? 'bg-success-light border-success text-success'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                {track.fixedOpLabel}
              </button>
            </div>
          )}
          {env === 'variables' && (
            <span className="text-[13px] text-light-on-surface-variant">
              Watch how assignment updates each labeled storage box in memory.
            </span>
          )}
          {env === 'conditions' && (
            <label className="inline-flex items-center gap-3 text-sm font-semibold text-light-on-surface">
              <span>Bloo Energy:</span>
              <input
                type="range"
                min={10}
                max={100}
                step={10}
                value={condState.energy}
                onChange={(e) =>
                  resetEnv('conditions', undefined, Number(e.target.value))
                }
                className="accent-light-primary"
              />
              <span className="px-2.5 py-0.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-[13px] tabular-nums">
                {condState.energy}
              </span>
            </label>
          )}
          {env === 'arrays' && (
            <span className="text-[13px] text-light-on-surface-variant">
              Traverse each 0-indexed slot and accumulate the total sum.
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={stepEnv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 whitespace-nowrap"
          >
            <StepForward className="w-4 h-4" />
            <span>Step</span>
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              if (isFinished) {
                resetEnv();
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-tertiary text-light-on-tertiary text-sm font-semibold hover:opacity-95 whitespace-nowrap"
          >
            {isActivelyPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span>{isActivelyPlaying ? 'Pause' : 'Run Code'}</span>
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => resetEnv()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface text-sm font-semibold hover:bg-light-surface-container whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </motion.button>
        </div>
      </div>

      {/* Main Split Execution Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
        {/* Left Interactive Visual Stage (7 cols) */}
        <section className="lg:col-span-7 min-w-0 bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-4 sm:p-6 overflow-hidden">
          <AnimatePresence mode="wait">
            {env === 'loops' && (
              <motion.div
                key="stage-loops"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-light-on-surface-variant">
                    Number Tiles 1–5 · Goal: include tile 5 on the final pass
                  </span>
                  <span className="font-mono font-semibold text-light-on-surface tabular-nums">
                    Printed {loopsState.x} / 5
                  </span>
                </div>

                <div className="overflow-x-auto pb-1">
                  <div className="relative grid grid-cols-5 gap-2 min-w-[380px] sm:min-w-0">
                  {Array.from({ length: 15 }, (_, cellIdx) => {
                    const r = Math.floor(cellIdx / 5);
                    const c = cellIdx % 5;
                    const tileNum = c + 1;
                    const isPath = r === 1;
                    const isGoal = r === 1 && tileNum === 5;
                    const isPlant =
                      (r === 0 && c === 1) || (r === 2 && c === 3);
                    const isFlower =
                      (r === 0 && c === 3) || (r === 2 && c === 0);
                    const collected = loopsState.x === 5;
                    const isCurrentCell = isPath && loopsState.x === tileNum;

                    return (
                      <div
                        key={`${r}-${c}`}
                        className={`h-24 sm:h-28 rounded-xl border flex items-center justify-center relative transition-colors duration-200 ${
                          isCurrentCell
                            ? 'bg-bloo-sky-light/60 border-light-primary'
                            : isPath
                            ? 'bg-light-surface-container-lowest border-light-outline-variant'
                            : 'bg-success-light/60 border-success/20'
                        }`}
                      >
                        {isPath && (
                          <span className="absolute bottom-1.5 right-2.5 font-mono text-xs text-light-on-surface-variant">
                            i={tileNum}
                          </span>
                        )}
                        <AnimatePresence>
                          {isGoal && !collected && (
                            <motion.div
                              initial={{ scale: 0.9 }}
                              animate={{ scale: [1, 1.12, 1] }}
                              exit={{ scale: 1.5, opacity: 0, y: -12 }}
                              transition={{
                                duration: collected ? 0.3 : 2,
                                repeat: collected ? 0 : Infinity,
                              }}
                            >
                              <Gem className="w-8 h-8 text-ruby" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                        {isPlant && <Trees className="w-6 h-6 text-success" />}
                        {isFlower && (
                          <Flower2 className="w-6 h-6 text-warning" />
                        )}
                      </div>
                    );
                  })}

                  <motion.div
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 flex items-center justify-center"
                    style={{ width: '20%' }}
                    animate={{
                      left: `${Math.max(0, loopsState.x - 1) * 20}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  >
                    <BlooMascot
                      mood={
                        loopsState.x === 5
                          ? 'celebrating'
                          : isFinished
                          ? 'encouraging'
                          : loopsState.step > 0
                          ? 'walking'
                          : 'idle'
                      }
                      speaking={state.voiceEnabled}
                      size={72}
                      className="w-12 h-12 sm:w-[72px] sm:h-[72px]"
                    />
                  </motion.div>
                </div>
                </div>

                {/* Tiered Socratic Hints for Stage 3 */}
                <div className="pt-2 border-t border-light-outline-variant flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-warning">
                      Tiered Guided Hints ({Math.min(hintTier, GUIDED_HINTS.length)}/
                      {GUIDED_HINTS.length})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setHintTier((t) =>
                          t >= GUIDED_HINTS.length ? 1 : t + 1
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1 rounded border border-warning bg-warning-light text-warning text-xs font-semibold hover:opacity-90"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>
                        {hintTier === 0
                          ? 'Show Hint 1'
                          : hintTier === 1
                          ? 'Show Hint 2'
                          : hintTier === 2
                          ? 'Concept Reminder'
                          : 'Cycle Hints'}
                      </span>
                    </button>
                  </div>
                  {hintTier > 0 && (
                    <div className="p-3 rounded-lg bg-warning-light border border-warning text-[13px] text-light-on-surface">
                      {GUIDED_HINTS[Math.min(hintTier - 1, GUIDED_HINTS.length - 1)]}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {env === 'variables' && (
              <motion.div
                key="stage-variables"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-light-on-surface-variant">
                    RAM Storage Containers
                  </span>
                  <BlooMascot
                    mood={varsState.step === 4 ? 'celebrating' : 'idle'}
                    size={56}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 py-4 sm:py-6">
                  {[
                    {
                      name: 'int score',
                      val: varsState.score,
                      wrap: 'border-gold bg-gold-light',
                      labelColor: 'text-warning',
                      active: varsState.step === 1 || varsState.step === 4,
                    },
                    {
                      name: 'int lives',
                      val: varsState.lives,
                      wrap: 'border-light-primary bg-light-primary-container',
                      labelColor: 'text-light-primary',
                      active: varsState.step === 2,
                    },
                    {
                      name: 'int bonus',
                      val: varsState.bonus,
                      wrap: 'border-light-secondary bg-light-secondary-container',
                      labelColor: 'text-light-secondary',
                      active: varsState.step === 3,
                    },
                  ].map((box) => (
                    <motion.div
                      key={box.name}
                      animate={{ scale: box.active ? 1.05 : 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 24,
                      }}
                      className={`p-6 rounded-2xl border-2 ${box.wrap} flex flex-col items-center gap-2`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold ${box.labelColor}`}
                      >
                        {box.name}
                      </span>
                      <AnimatePresence mode="popLayout">
                        <motion.div
                          key={box.val}
                          initial={{ scale: 0.65, opacity: 0, y: -6 }}
                          animate={{ scale: 1, opacity: 1, y: 0 }}
                          exit={{ scale: 0.65, opacity: 0, y: 6 }}
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 22,
                          }}
                          className="font-display text-[40px] leading-[48px] font-bold text-light-on-surface tabular-nums"
                        >
                          {box.val}
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {env === 'conditions' && (
              <motion.div
                key="stage-conditions"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col items-center gap-5 py-4"
              >
                <div className="px-4 py-2 rounded-full bg-light-primary-container border border-light-primary font-mono text-[13px] text-light-on-surface">
                  if (energy &gt;= 50) →{' '}
                  <strong>{condState.energy >= 50 ? 'TRUE' : 'FALSE'}</strong>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
                  <motion.div
                    animate={{
                      scale: condState.branch === 'left' ? 1.03 : 1,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 320,
                      damping: 25,
                    }}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-2 min-h-[132px] justify-center ${
                      condState.branch === 'left'
                        ? 'border-success bg-success-light'
                        : 'border-light-outline-variant bg-light-surface-container-lowest'
                    }`}
                  >
                    <span className="text-sm font-semibold text-success">
                      True Branch: Boost Ready!
                    </span>
                    {condState.branch === 'left' ? (
                      <motion.div
                        layoutId="cond-bloo"
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 24,
                        }}
                      >
                        <BlooMascot mood="celebrating" size={68} />
                      </motion.div>
                    ) : (
                      <Zap className="w-8 h-8 text-success" />
                    )}
                  </motion.div>
                  <motion.div
                    animate={{
                      scale: condState.branch === 'right' ? 1.03 : 1,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 320,
                      damping: 25,
                    }}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-2 min-h-[132px] justify-center ${
                      condState.branch === 'right'
                        ? 'border-warning bg-warning-light'
                        : 'border-light-outline-variant bg-light-surface-container-lowest'
                    }`}
                  >
                    <span className="text-sm font-semibold text-warning">
                      False Branch: Recharge
                    </span>
                    {condState.branch === 'right' ? (
                      <motion.div
                        layoutId="cond-bloo"
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 24,
                        }}
                      >
                        <BlooMascot mood="encouraging" size={68} />
                      </motion.div>
                    ) : (
                      <BatteryCharging className="w-8 h-8 text-warning" />
                    )}
                  </motion.div>
                </div>
                {condState.branch === 'none' && (
                  <motion.div
                    layoutId="cond-bloo"
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 24,
                    }}
                  >
                    <BlooMascot mood="thinking" size={64} />
                  </motion.div>
                )}
              </motion.div>
            )}

            {env === 'arrays' && (
              <motion.div
                key="stage-arrays"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 py-4 sm:py-8"
              >
                {arrState.vals.map((v, i) => {
                  const isActive = arrState.step > 0 && i === arrState.idx;
                  return (
                    <motion.div
                      key={i}
                      animate={{ y: isActive ? -6 : 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 360,
                        damping: 24,
                      }}
                      className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1.5 min-h-[132px] ${
                        isActive
                          ? 'border-light-primary bg-light-primary-container'
                          : 'border-light-outline-variant bg-light-surface-container-lowest'
                      }`}
                    >
                      <span className="font-mono text-xs text-light-on-surface-variant">
                        arr[{i}]
                      </span>
                      <span className="font-display text-[26px] font-bold text-light-on-surface tabular-nums">
                        {v}
                      </span>
                      {isActive && (
                        <motion.div
                          layoutId="arr-bloo"
                          transition={{
                            type: 'spring',
                            stiffness: 340,
                            damping: 24,
                          }}
                        >
                          <BlooMascot mood="exploring" size={48} />
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Right Synchronized Code + Variable Trace + Explanation (5 cols) */}
        <aside className="lg:col-span-5 min-w-0 flex flex-col gap-4">
          <div className="bg-dark-surface text-dark-on-surface rounded-2xl border border-dark-outline-variant overflow-hidden">
            <div className="px-4 py-2.5 bg-dark-surface-container-lowest border-b border-dark-outline-variant flex items-center justify-between gap-2">
              <span className="font-mono text-[13px] text-bloo-sky truncate">
                {track.fileName}
              </span>
              <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums shrink-0">
                {stepBadge}
              </span>
            </div>
            <div className="p-4 flex flex-col gap-1 font-mono text-[13px] overflow-x-auto">
              {codeLines.map((l, idx) => (
                <div
                  key={`${env}-${idx}-${l}`}
                  className={`relative z-0 px-3 py-1 rounded transition-colors ${
                    idx === activeLine ? 'text-dark-surface font-semibold' : ''
                  }`}
                >
                  {idx === activeLine && (
                    <motion.span
                      layoutId="guide-code-line"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded bg-bloo-sky -z-10"
                    />
                  )}
                  <span className="mr-3 select-none opacity-75">{idx + 1}</span>
                  {l}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {traceCards.map((c) => (
              <div
                key={c.label}
                className="p-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden"
              >
                <span className="text-xs font-semibold text-light-on-surface-variant">
                  {c.label}
                </span>
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={c.value}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.14 }}
                    className={`font-mono text-[20px] font-bold tabular-nums mt-0.5 ${
                      c.colorClass || 'text-light-on-surface'
                    }`}
                  >
                    {c.value}
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={explanation}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-3"
            >
              <span className="w-9 h-9 rounded-full bg-bloo-sky-light text-light-primary inline-flex items-center justify-center shrink-0">
                <Info className="w-4 h-4" />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-semibold text-light-primary">
                  Execution Trace
                </span>
                <p className="text-[14px] leading-[22px] text-light-on-surface">
                  {explanation}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </div>
  );
}
