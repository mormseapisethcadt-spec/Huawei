'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react';
import { MotionConfig } from 'motion/react';
import {
  getDiagnosticQuestions,
  getIslandsForLanguage,
  ISLANDS,
} from '@/lib/dcode-data';

const STORAGE_KEY = 'dcode_app_state_v1';

export type DCodeView =
  | 'landing'
  | 'auth'
  | 'onboarding'
  | 'tutorial'
  | 'language'
  | 'diagnosis'
  | 'results'
  | 'world'
  | 'module'
  | 'guide'
  | 'practice'
  | 'completion'
  | 'progress';

export const VIEW_TO_PATH: Record<DCodeView, string> = {
  landing: '/',
  auth: '/auth',
  onboarding: '/onboarding',
  tutorial: '/tutorial',
  language: '/language',
  diagnosis: '/diagnosis',
  results: '/results',
  world: '/world',
  module: '/module',
  guide: '/guide',
  practice: '/practice',
  completion: '/completion',
  progress: '/progress',
};

export function pathToView(pathname: string): DCodeView {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entry = (Object.entries(VIEW_TO_PATH) as [DCodeView, string][]).find(
    ([, p]) => p === clean
  );
  return entry ? entry[0] : 'landing';
}

export interface EvaluationResult {
  status: 'Accepted' | 'Wrong Answer' | 'Compilation Error' | 'Partial Success';
  passed: number;
  total: number;
  output: string;
  category: string;
  reason: string;
  hint: string;
  recommendedRoute: 'next' | 'module' | 'guide' | 'practice';
}

export interface ActivityEntry {
  id: string;
  label: string;
  topic: string;
  time: string;
}

export interface OnboardingProfile {
  goal: string;
  experience: string;
  preference: string;
  availability: string;
  difficulty: string;
}

export interface DCodeState {
  user: { name: string; email: string; loggedIn: boolean };
  voiceEnabled: boolean;
  onboardingStep: number;
  onboarding: OnboardingProfile;
  tutorialDemoMoved: boolean;
  tutorialHintShown: boolean;
  selectedLanguage: string;
  diagIndex: number;
  diagAnswers: Record<string, number>;
  diagSubmitted: boolean;
  activeIslandId: string;
  activeLessonId: string;
  activeChapterIndex: number;
  activeGuideEnv: 'loops' | 'variables' | 'conditions' | 'arrays';
  checkpointAnswers: Record<string, number>;
  completedLessons: string[];
  completedExercises: string[];
  xp: number;
  streakDays: number;
  lastLearningDay?: string;
  activityLog: ActivityEntry[];
  practiceDrafts: Record<string, string>;
  activeExerciseId: string;
  lastEvalResult: EvaluationResult | null;
}

const DEFAULT_STATE: DCodeState = {
  user: { name: '', email: '', loggedIn: false },
  voiceEnabled: false,
  onboardingStep: 0,
  onboarding: {
    goal: 'Learning programming from scratch',
    experience: 'No programming experience',
    preference: 'A balanced combination',
    availability: '15 minutes',
    difficulty: 'Developing programming logic',
  },
  tutorialDemoMoved: false,
  tutorialHintShown: false,
  selectedLanguage: 'C',
  diagIndex: 0,
  diagAnswers: {},
  diagSubmitted: false,
  activeIslandId: 'loops',
  activeLessonId: 'for-loops',
  activeChapterIndex: 0,
  activeGuideEnv: 'loops',
  checkpointAnswers: {},
  completedLessons: [],
  completedExercises: [],
  xp: 0,
  streakDays: 0,
  activityLog: [],
  practiceDrafts: {},
  activeExerciseId: 'sum-evens',
  lastEvalResult: null,
};

interface NavigateOptions {
  islandId?: string;
  lessonId?: string;
  chapterIndex?: number;
  guideEnv?: 'loops' | 'variables' | 'conditions' | 'arrays';
  exerciseId?: string;
  query?: string;
}

interface DCodeContextValue {
  state: DCodeState;
  activeView: DCodeView;
  hydrated: boolean;
  setInitialView: (view: DCodeView) => void;
  navigate: (view: DCodeView, options?: NavigateOptions) => void;
  updateState: (updater: (prev: DCodeState) => DCodeState) => void;
  toggleVoice: () => void;
  speak: (text: string) => void;
  addActivity: (label: string, topic: string) => void;
  toggleLessonDone: (lessonId: string) => void;
  markExerciseSolved: (exerciseId: string, title: string, topic: string) => void;
  markLessonCompleted: (lessonId: string) => void;
  resetProgress: () => void;
  startLocalProfile: (name: string, email: string) => void;
  diagnosticSummary: {
    correctCount: number;
    total: number;
    topicStats: Record<string, boolean>;
    strengths: string[];
    gaps: string[];
    recommendedIsland: (typeof ISLANDS)[number];
  };
}

function learningDay(state: DCodeState) {
  const now = new Date();
  const day = (d: Date) => [d.getFullYear(), d.getMonth()+1, d.getDate()].join('-');
  const today = day(now);
  now.setDate(now.getDate()-1);
  return { lastLearningDay: today, streakDays: state.lastLearningDay === today ? state.streakDays : state.lastLearningDay === day(now) ? state.streakDays + 1 : 1 };
}

const DCodeContext = createContext<DCodeContextValue | null>(null);

export function DCodeProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DCodeState>(DEFAULT_STATE);
  const [activeView, setActiveView] = useState<DCodeView>('landing');
  const [hydrated, setHydrated] = useState(false);

  const persist = useCallback((next: DCodeState) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setState((prev) => ({
            ...prev,
            ...parsed,
            onboarding: { ...prev.onboarding, ...(parsed.onboarding || {}) },
            user: { ...prev.user, ...(parsed.user || {}) },
          }));
        }
        if (typeof window !== 'undefined') {
          setActiveView(pathToView(window.location.pathname));
        }
      } catch {
        // Ignore storage read errors
      }
      setHydrated(true);
    });

    const handlePopState = () => {
      setActiveView(pathToView(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      active = false;
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const setInitialView = useCallback((view: DCodeView) => {
    setActiveView(view);
  }, []);

  const updateState = useCallback(
    (updater: (prev: DCodeState) => DCodeState) => {
      setState((prev) => {
        const next = updater(prev);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const navigate = useCallback(
    (view: DCodeView, options?: NavigateOptions) => {
      if (options) {
        updateState((prev) => ({
          ...prev,
          activeIslandId: options.islandId ?? prev.activeIslandId,
          activeLessonId: options.lessonId ?? prev.activeLessonId,
          activeChapterIndex:
            options.chapterIndex !== undefined
              ? options.chapterIndex
              : prev.activeChapterIndex,
          activeGuideEnv: options.guideEnv ?? prev.activeGuideEnv,
          activeExerciseId: options.exerciseId ?? prev.activeExerciseId,
          lastEvalResult:
            options.exerciseId !== undefined ? null : prev.lastEvalResult,
        }));
      }

      setActiveView(view);

      if (typeof window !== 'undefined') {
        const base = VIEW_TO_PATH[view] || '/';
        const nextUrl = options?.query ? `${base}?${options.query}` : base;
        if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
          window.history.pushState(null, '', nextUrl);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [updateState]
  );

  const speak = useCallback(
    (text: string) => {
      if (!state.voiceEnabled) return;
      try {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(text);
          utter.rate = 1.02;
          window.speechSynthesis.speak(utter);
        }
      } catch {
        // Ignore TTS failure
      }
    },
    [state.voiceEnabled]
  );

  const toggleVoice = useCallback(() => {
    updateState((prev) => {
      const nextVoice = !prev.voiceEnabled;
      try {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          if (nextVoice) {
            const utter = new SpeechSynthesisUtterance(
              'Voice guidance enabled.'
            );
            utter.rate = 1.02;
            window.speechSynthesis.speak(utter);
          }
        }
      } catch {
        // Ignore TTS failure
      }
      return { ...prev, voiceEnabled: nextVoice };
    });
  }, [updateState]);

  const addActivity = useCallback(
    (label: string, topic: string) => {
      updateState((prev) => {
        const entry: ActivityEntry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          label,
          topic,
          time: 'Just now',
        };
        return {
          ...prev,
          activityLog: [entry, ...prev.activityLog].slice(0, 8),
        };
      });
    },
    [updateState]
  );

  const toggleLessonDone = useCallback(
    (lessonId: string) => {
      updateState((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        const completedLessons = exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId];
        const xpDelta = exists ? -60 : 60;
        return {
          ...prev,
          ...(!exists ? learningDay(prev) : {}),
          completedLessons,
          xp: Math.max(0, prev.xp + xpDelta),
        };
      });
    },
    [updateState]
  );

  const markExerciseSolved = useCallback(
    (exerciseId: string, title: string, topic: string) => {
      updateState((prev) => {
        if (prev.completedExercises.includes(exerciseId)) return prev;
        const entry: ActivityEntry = {
          id: `${Date.now()}-ex`,
          label: `Solved: ${title}`,
          topic,
          time: 'Just now',
        };
        return {
          ...prev,
          ...learningDay(prev),
          completedExercises: [...prev.completedExercises, exerciseId],
          xp: prev.xp + 40,
          activityLog: [entry, ...prev.activityLog].slice(0, 8),
        };
      });
    },
    [updateState]
  );

  const markLessonCompleted = useCallback(
    (lessonId: string) => {
      updateState((prev) => {
        if (prev.completedLessons.includes(lessonId)) return prev;
        const entry: ActivityEntry = {
          id: `${Date.now()}-les`,
          label: `Mastered lesson: ${lessonId}`,
          topic: 'Completion',
          time: 'Just now',
        };
        return {
          ...prev,
          ...learningDay(prev),
          completedLessons: [...prev.completedLessons, lessonId],
          xp: prev.xp + 60,
          activityLog: [entry, ...prev.activityLog].slice(0, 8),
        };
      });
    },
    [updateState]
  );

  const resetProgress = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    const fresh: DCodeState = {
      ...DEFAULT_STATE,
      completedLessons: [],
      completedExercises: [],
      xp: 0,
      streakDays: 0,
      activityLog: [],
    };
    persist(fresh);
    setState(fresh);
  }, [persist]);

  const startLocalProfile = useCallback((name: string, email: string) => {
    updateState(prev => {
      const same = prev.user.email.toLowerCase() === email.toLowerCase();
      return { ...(same ? prev : DEFAULT_STATE), user: { name, email, loggedIn: true } };
    });
  }, [updateState]);

  const diagnosticSummary = React.useMemo(() => {
    const questions = getDiagnosticQuestions(state.selectedLanguage);
    const islands = getIslandsForLanguage(state.selectedLanguage);
    let correctCount = 0;
    const topicStats: Record<string, boolean> = {};
    const counts: Record<string, { correct: number; total: number }> = {};
    questions.forEach((q) => {
      const picked = state.diagAnswers[q.id];
      const isCorrect = picked === q.correct;
      if (isCorrect) correctCount++;
      const count = counts[q.topic] ??= { correct: 0, total: 0 };
      count.total++;
      if (isCorrect) count.correct++;
    });
    for (const [topic, count] of Object.entries(counts)) topicStats[topic] = count.correct / count.total >= 0.8;
    const strengths = Object.keys(topicStats).filter((t) => topicStats[t]);
    const gaps = Object.keys(topicStats).filter((t) => !topicStats[t]);
    const recommendedIsland =
      islands.find((isl) => gaps.includes(isl.topic)) || islands[3];
    return {
      correctCount,
      total: questions.length,
      topicStats,
      strengths,
      gaps,
      recommendedIsland,
    };
  }, [state.diagAnswers, state.selectedLanguage]);

  return (
    <MotionConfig reducedMotion="user">
      <DCodeContext.Provider
        value={{
          state,
          activeView,
          hydrated,
          setInitialView,
          navigate,
          updateState,
          toggleVoice,
          speak,
          addActivity,
          toggleLessonDone,
          markExerciseSolved,
          markLessonCompleted,
          resetProgress,
          startLocalProfile,
          diagnosticSummary,
        }}
      >
        {children}
      </DCodeContext.Provider>
    </MotionConfig>
  );
}

export function useDCode() {
  const ctx = useContext(DCodeContext);
  if (!ctx) {
    throw new Error('useDCode must be used within DCodeProvider');
  }
  return ctx;
}
