import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function IntroSplash({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2350);
    return () => clearTimeout(timer);
  }, []);

  const handleExitComplete = () => {
    onComplete?.();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.95,
            transition: { duration: 0.65, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1522] via-[#101C2C] to-[#064E3B] text-white overflow-hidden select-none px-6"
        >
          {/* Ambient radial glow orbs */}
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute w-[520px] h-[520px] rounded-full bg-[#12B886]/20 blur-[110px]"
          />
          <motion.div
            animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-32 -right-32 w-[440px] h-[440px] rounded-full bg-[#087F5B]/30 blur-[100px]"
          />

          {/* Centerpiece Animated Emblem */}
          <div className="relative flex flex-col items-center text-center z-10">
            <div className="relative flex items-center justify-center mb-8">
              {/* Expanding Pulse Rings */}
              <motion.span
                initial={{ scale: 0.7, opacity: 0.7 }}
                animate={{ scale: 2.1, opacity: 0 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                className="absolute w-28 h-28 rounded-3xl border-2 border-[#12B886]/50"
              />
              <motion.span
                initial={{ scale: 0.7, opacity: 0.6 }}
                animate={{ scale: 2.5, opacity: 0 }}
                transition={{ duration: 1.8, delay: 0.45, repeat: Infinity, ease: 'easeOut' }}
                className="absolute w-28 h-28 rounded-3xl border border-[#D3F9E7]/40"
              />

              {/* Main Glowing Logo Box */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0, rotate: -12 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-[#087F5B] via-[#12B886] to-teal-400 flex items-center justify-center shadow-[0_0_50px_rgba(18,184,134,0.55)] ring-2 ring-white/25"
              >
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  className="w-14 h-14 text-white"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <motion.path
                    d="M4 24h9l4.5-12 7 24 5-14 4 7H44"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.15, delay: 0.2, ease: 'easeInOut' }}
                  />
                </svg>
              </motion.div>
            </div>

            {/* Big Brand Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
                Pharmacy<span className="text-[#12B886]">Pulse</span>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#D3F9E7]/85 font-semibold"
              >
                Smart Campus Pharmacy · LPU Gate
              </motion.p>
            </motion.div>

            {/* Sleek Loading Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-9 w-56 sm:w-64 h-1.5 rounded-full bg-white/10 overflow-hidden"
            >
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#12B886] via-[#D3F9E7] to-[#12B886]"
              />
            </motion.div>
          </div>

          {/* Skip Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            whileHover={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            onClick={() => setVisible(false)}
            className="absolute bottom-7 right-7 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-slate-200 transition-colors"
          >
            Skip Intro →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
