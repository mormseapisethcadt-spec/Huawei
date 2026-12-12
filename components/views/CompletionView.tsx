'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Star, Gem } from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';
import { getIslandsForLanguage, getLanguageTrack } from '@/lib/dcode-data';

export function CompletionView() {
  const { state, navigate } = useDCode();
  const track = getLanguageTrack(state.selectedLanguage);
  const islands = getIslandsForLanguage(state.selectedLanguage);
  const activeIdx = islands.findIndex((i) => i.id === state.activeIslandId);
  const activeIsland = (activeIdx >= 0 ? islands[activeIdx] : islands[3]) || islands[0];
  const nextIsland = islands[(Math.max(0, activeIdx) + 1) % islands.length];
  const nextLesson = nextIsland.lessons[0];

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 bg-light-surface-container-low">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center gap-5"
      >
        <div className="flex items-center gap-6">
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-8, 8, -8] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Star className="w-8 h-8 text-warning fill-gold" />
          </motion.div>
          <BlooMascot mood="celebrating" size={140} />
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [8, -8, 8] }}
            transition={{
              duration: 2.8,
              delay: 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Gem className="w-8 h-8 text-ruby" />
          </motion.div>
        </div>

        <span className="text-xs font-semibold text-warning">
          {track.name} Track • Tests Passed • Mastery +14%
        </span>

        <h1 className="font-headline text-[26px] sm:text-[30px] leading-[32px] sm:leading-[36px] font-bold text-light-on-surface">
          {activeIsland.title} Mastered!
        </h1>
        <p className="text-[15px] leading-[24px] text-light-on-surface-variant max-w-md">
          {activeIsland.title} in {track.name} progressed to the next mastery
          milestone. You verified your logic across edge cases and boundary
          checks.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('progress')}
            className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95"
          >
            View Progress Dashboard
          </motion.button>
          <button
            type="button"
            onClick={() =>
              navigate('module', {
                islandId: nextIsland.id,
                lessonId: nextLesson.id,
                chapterIndex: 0,
                query: `island=${nextIsland.id}&lesson=${nextLesson.id}`,
              })
            }
            className="px-4 py-2.5 rounded border border-light-outline-variant text-sm font-semibold hover:bg-light-surface-container-low transition-colors"
          >
            Next Topic: {nextIsland.title}
          </button>
          <button
            type="button"
            onClick={() => navigate('world')}
            className="px-4 py-2.5 rounded border border-light-outline-variant text-sm font-semibold hover:bg-light-surface-container-low transition-colors"
          >
            Learning Map
          </button>
        </div>
      </motion.div>
    </div>
  );
}
