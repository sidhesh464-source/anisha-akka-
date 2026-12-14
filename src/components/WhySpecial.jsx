import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Sun,
  HeartHandshake,
  Crown,
  Heart,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { SPECIAL_REASONS } from '../data/memories';

const ICON_MAP = {
  Sparkles,
  Sun,
  HeartHandshake,
  Crown,
  Heart,
};

export default function WhySpecial({ onNext }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % SPECIAL_REASONS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const reason = SPECIAL_REASONS[index];
  const Icon = ICON_MAP[reason.icon] || Heart;

  const prevCard = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? SPECIAL_REASONS.length - 1 : prev - 1));
  };

  const nextCard = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % SPECIAL_REASONS.length);
  };

  const cardVariants = {
    enter: (dir) => ({
      rotateY: dir > 0 ? 55 : -55,
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      rotateY: 0,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.55, ease: 'easeOut' },
    },
    exit: (dir) => ({
      rotateY: dir > 0 ? -55 : 55,
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.9,
      transition: { duration: 0.35, ease: 'easeIn' },
    }),
  };

  return (
    <section className="relative z-30 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#F9EFFF] to-[#E9DDFB]/70 px-4 py-16 sm:px-6">
      <div className="mx-auto w-full max-w-md text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#E9DDFB] px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-[#7251A5]">
          <Heart className="h-3.5 w-3.5 fill-[#7251A5]" /> From the Heart
        </span>
        <h2 className="mt-4 font-serif text-3xl font-bold text-[#4C3275] sm:text-5xl">
          Why You Are So Special
        </h2>
        <p className="mt-2 text-sm text-[#6B5094]">
          {index + 1} of {SPECIAL_REASONS.length}
        </p>

        {/* 3D Perspective Card */}
        <div className="mt-8" style={{ perspective: '1100px' }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={reason.id}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="glass-card mx-auto flex min-h-[270px] w-full flex-col items-center justify-center rounded-3xl p-8 text-center shadow-[0_20px_50px_rgba(114,81,165,0.18)]"
            >
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B69AE8] to-[#7251A5] text-white shadow-lg">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-2xl font-semibold leading-snug text-[#4C3275]">
                “{reason.message}”
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6B5094]">
                {reason.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prevCard}
            aria-label="Previous reason"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#B69AE8]/60 bg-white text-[#7251A5] shadow-md transition hover:bg-[#E9DDFB]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {SPECIAL_REASONS.map((r, i) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Reason ${i + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === index ? 'w-7 bg-[#7251A5]' : 'w-2.5 bg-[#B69AE8]/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextCard}
            aria-label="Next reason"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#B69AE8]/60 bg-white text-[#7251A5] shadow-md transition hover:bg-[#E9DDFB]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className="mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#7251A5] to-[#B69AE8] px-8 py-3.5 text-sm font-medium text-white shadow-lg transition hover:scale-105"
          >
            Next Surprise
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </section>
  );
}
