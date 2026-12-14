import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Gift } from 'lucide-react';

export default function IntroSurprise({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);

    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.58 },
      colors: ['#B69AE8', '#E9DDFB', '#FFFFFF', '#7251A5', '#E8D6AE'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.6 },
        colors: ['#B69AE8', '#FFFFFF', '#E8D6AE'],
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.6 },
        colors: ['#B69AE8', '#FFFFFF', '#E8D6AE'],
      });
    }, 250);

    setTimeout(() => {
      onOpen();
    }, 1150);
  };

  return (
    <AnimatePresence>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.9 }}
        className="relative z-30 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B1B42] via-[#4C3275] to-[#7251A5] px-6 text-center text-white"
      >
        {/* Ambient glowing orbs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#B69AE8]/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#E8D6AE]/20 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative max-w-xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#E9DDFB] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#E8D6AE]" />
            December 17 • A Secret Surprise
          </div>

          <h1 className="font-serif text-4xl font-semibold tracking-wide text-white sm:text-5xl md:text-6xl">
            Hey Anisha Akka... <span className="inline-block animate-pulse">💜</span>
          </h1>

          <p className="mt-4 font-sans text-base font-light text-[#E9DDFB]/90 sm:text-lg">
            Someone has created a little world just for you.
          </p>

          {/* Animated Gift Box */}
          <div className="my-10 flex justify-center">
            <motion.button
              type="button"
              onClick={handleOpen}
              aria-label="Open your birthday surprise gift box"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              animate={
                opening
                  ? { scale: [1, 1.15, 0.9], rotate: [0, -4, 4, 0] }
                  : { y: [0, -10, 0] }
              }
              transition={
                opening
                  ? { duration: 0.6 }
                  : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="group relative flex h-40 w-40 cursor-pointer items-center justify-center rounded-3xl border border-white/30 bg-gradient-to-br from-[#B69AE8]/40 to-[#7251A5]/60 shadow-[0_0_60px_rgba(182,154,232,0.55)] backdrop-blur-xl"
            >
              {/* Ribbon */}
              <div className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-b from-[#E8D6AE] to-[#CBB17D] opacity-90" />
              <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-r from-[#E8D6AE] to-[#CBB17D] opacity-90" />

              {/* Lid */}
              <motion.div
                animate={opening ? { y: -42, rotate: -14, opacity: 0 } : { y: 0 }}
                transition={{ duration: 0.55 }}
                className="absolute -top-3 inset-x-[-6px] h-9 rounded-xl border border-white/40 bg-gradient-to-r from-[#E9DDFB] via-[#B69AE8] to-[#E9DDFB] shadow-lg"
              />

              <Gift className="relative z-10 h-14 w-14 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:scale-110" />
            </motion.button>
          </div>

          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E9DDFB] via-white to-[#E8D6AE] px-8 py-4 font-sans text-sm font-semibold tracking-wider text-[#4C3275] shadow-[0_10px_35px_rgba(232,214,174,0.45)] transition-all hover:shadow-[0_14px_45px_rgba(232,214,174,0.65)] sm:text-base"
          >
            OPEN YOUR SURPRISE 🎁
          </motion.button>
        </motion.div>
      </motion.section>
    </AnimatePresence>
  );
}
