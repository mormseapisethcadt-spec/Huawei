'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DCodeView, useDCode } from '@/components/DCodeContext';
import { LandingView } from '@/components/views/LandingView';
import { AuthView } from '@/components/views/AuthView';
import { OnboardingView } from '@/components/views/OnboardingView';
import { TutorialView } from '@/components/views/TutorialView';
import { LanguageView } from '@/components/views/LanguageView';
import { DiagnosisView } from '@/components/views/DiagnosisView';
import { ResultsView } from '@/components/views/ResultsView';
import { WorldView } from '@/components/views/WorldView';
import { ModuleView } from '@/components/views/ModuleView';
import { GuideView } from '@/components/views/GuideView';
import { PracticeView } from '@/components/views/PracticeView';
import { CompletionView } from '@/components/views/CompletionView';
import { ProgressView } from '@/components/views/ProgressView';

export function DCodeWorkspace({
  initialView = 'landing',
}: {
  initialView?: DCodeView;
}) {
  const { state, activeView, hydrated, setInitialView, updateState, navigate } = useDCode();

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      setInitialView(initialView);
      if (typeof window !== 'undefined' && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        const island = params.get('island');
        const lesson = params.get('lesson');
        const env = params.get('env');
        if (
          island ||
          lesson ||
          (env &&
            ['loops', 'variables', 'conditions', 'arrays'].includes(env))
        ) {
          updateState((prev) => ({
            ...prev,
            activeIslandId: island || prev.activeIslandId,
            activeLessonId: lesson || prev.activeLessonId,
            activeGuideEnv:
              env && ['loops', 'variables', 'conditions', 'arrays'].includes(env)
                ? (env as 'loops' | 'variables' | 'conditions' | 'arrays')
                : prev.activeGuideEnv,
          }));
        }
      }
    });
    return () => {
      active = false;
    };
  }, [initialView, setInitialView, updateState]);

  const requiresProfile = activeView !== 'landing' && activeView !== 'auth';
  useEffect(() => {
    if (hydrated && requiresProfile && !state.user.loggedIn) navigate('auth');
  }, [hydrated, requiresProfile, state.user.loggedIn, navigate]);
  const currentView = !hydrated ? 'landing' : requiresProfile && !state.user.loggedIn ? 'auth' : activeView;

  const renderView = (view: DCodeView) => {
    switch (view) {
      case 'landing':
        return <LandingView />;
      case 'auth':
        return <AuthView />;
      case 'onboarding':
        return <OnboardingView />;
      case 'tutorial':
        return <TutorialView />;
      case 'language':
        return <LanguageView />;
      case 'diagnosis':
        return <DiagnosisView />;
      case 'results':
        return <ResultsView />;
      case 'world':
        return <WorldView />;
      case 'module':
        return <ModuleView />;
      case 'guide':
        return <GuideView />;
      case 'practice':
        return <PracticeView />;
      case 'completion':
        return <CompletionView />;
      case 'progress':
        return <ProgressView />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentView}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 flex flex-col"
      >
        {renderView(currentView)}
      </motion.div>
    </AnimatePresence>
  );
}
