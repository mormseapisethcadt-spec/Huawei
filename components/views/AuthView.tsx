'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff } from 'lucide-react';
import { BlooMascot } from '@/components/BlooMascot';
import { useDCode } from '@/components/DCodeContext';

export function AuthView() {
  const { state, updateState, addActivity, navigate } = useDCode();
  const [name, setName] = useState(state.user.name || '');
  const [email, setEmail] = useState(state.user.email || '');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanEmail.includes('@') || password.length < 6) {
      setError(
        'Please enter a display name, valid email, and password (6+ characters).'
      );
      return;
    }
    setError('');
    updateState((prev) => ({
      ...prev,
      user: { name: cleanName, email: cleanEmail, loggedIn: true },
    }));
    addActivity(`Joined DCode as ${cleanName}`, 'Account');
    navigate('onboarding');
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 bg-light-surface-container-low">
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col gap-5"
      >
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <BlooMascot mood="welcoming" size={72} />
          <div className="flex flex-col">
            <h1 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
              Welcome back · Create your account
            </h1>
            <p className="text-[13px] text-light-on-surface-variant">
              Student &amp; Instructor adaptive learning workspace — saved locally.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-light-on-surface">
              Full Name (Student or Instructor)
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Chen"
              className="rounded border border-light-outline-variant px-3 py-2 text-[15px] bg-light-surface focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-light-on-surface">
              Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              className="rounded border border-light-outline-variant px-3 py-2 text-[15px] bg-light-surface focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-light-on-surface">
              Password
            </span>
            <div className="relative flex items-center">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full rounded border border-light-outline-variant px-3 py-2 pr-10 text-[15px] bg-light-surface focus:border-light-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
              >
                {showPw ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </label>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-3 py-2 rounded bg-light-error-container text-light-on-error-container text-[13px]"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-95 transition-opacity duration-150"
          >
            Continue to 5-Minute Baseline
          </motion.button>
        </form>

        <p className="text-[13px] text-light-on-surface-variant text-center">
          Local Student / Instructor workspace — passwords are never stored or transmitted.
        </p>
      </motion.div>
    </div>
  );
}
