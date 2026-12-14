import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, CalendarHeart } from 'lucide-react';

export default function HeroSection({ onBegin }) {
  const handleBegin = () => {
    if (onBegin) onBegin();
  };

  return (
    <section className="relative z-30 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#E9DDFB] via-[#F9EFFF] to-white px-6 py-20 text-center">
      {/* Soft radial glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B69AE8]/25 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative max-w-4xl"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#B69AE8]/40 bg-white/70 px-5 py-2 text-xs font-medium tracking-[0.2em] uppercase text-[#7251A5] shadow-sm backdrop-blur-md">
          <CalendarHeart className="h-4 w-4 text-[#7251A5]" />
          December 17 • A Celebration of You
          <Sparkles className="h-4 w-4 text-[#C5A467]" />
        </div>

        <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-[#4C3275] sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block">HAPPY BIRTHDAY</span>
          <span className="mt-2 block text-gradient-lavender drop-shadow-sm">
            ANISHA AKKA
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.9 }}
          className="mx-auto mt-6 max-w-2xl font-sans text-base font-normal leading-relaxed text-[#5E4585] sm:text-xl"
        >
          To the most beautiful soul, you deserve all the happiness in this universe.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={handleBegin}
            className="cursor-pointer rounded-full bg-gradient-to-r from-[#7251A5] to-[#B69AE8] px-8 py-3.5 font-sans text-sm font-medium tracking-wide text-white shadow-[0_10px_30px_rgba(114,81,165,0.3)] transition-transform hover:scale-105"
          >
            Begin the Celebration ✨
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll-down indicator */}
      <motion.button
        type="button"
        onClick={handleBegin}
        aria-label="Scroll down to birthday cake"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 flex cursor-pointer flex-col items-center gap-1 text-xs font-medium tracking-widest uppercase text-[#7251A5]/70 hover:text-[#7251A5]"
      >
        <span>Scroll</span>
        <ChevronDown className="h-5 w-5" />
      </motion.button>
    </section>
  );
}
