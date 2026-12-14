import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Utensils, ArrowRight, RotateCcw } from 'lucide-react';

export default function BirthdayCake({ onWishComplete, onNext }) {
  const [isCut, setIsCut] = useState(false);

  const handleCutCake = () => {
    if (isCut) return;
    setIsCut(true);

    const duration = 2200;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 65,
        origin: { x: 0.15, y: 0.65 },
        colors: ['#B69AE8', '#E9DDFB', '#FFFFFF', '#E8D6AE', '#7251A5'],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 65,
        origin: { x: 0.85, y: 0.65 },
        colors: ['#B69AE8', '#E9DDFB', '#FFFFFF', '#E8D6AE', '#7251A5'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    if (onWishComplete) onWishComplete();
  };

  const handleNextPage = () => {
    if (onNext) onNext();
  };

  return (
    <section
      id="cake-section"
      className="relative z-30 overflow-hidden bg-gradient-to-b from-white via-[#F9EFFF] to-[#E9DDFB]/60 px-6 py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E9DDFB] px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-[#7251A5]">
            <Sparkles className="h-3.5 w-3.5" /> Cake Cutting
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#4C3275] sm:text-5xl">
            Cut Your Birthday Cake
          </h2>
          <p className="mt-3 text-sm text-[#6B5094] sm:text-base">
            {isCut
              ? 'Yay! May all your dreams come true, Anisha Akka! 💜'
              : 'Tap the cake or the button below to cut it into two pieces ✨'}
          </p>
        </motion.div>

        {/* 3D-Style Layered Lavender & White Cake that splits into 2 parts */}
        <div
          onClick={handleCutCake}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleCutCake()}
          aria-label="3D Birthday Cake - click to cut into two parts"
          className="relative mx-auto mt-14 flex max-w-md cursor-pointer flex-col items-center select-none"
        >
          {/* Animated Knife */}
          <AnimatePresence>
            {isCut && (
              <motion.div
                initial={{ y: -90, opacity: 0, rotate: -15 }}
                animate={{ y: 40, opacity: [0, 1, 1, 0], rotate: 0 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-0 z-30 flex flex-col items-center"
              >
                <div className="h-10 w-3 rounded-t-full bg-gradient-to-b from-[#7251A5] to-[#4C3275] shadow" />
                <div className="h-20 w-2 rounded-b-full bg-gradient-to-b from-white via-[#E9DDFB] to-[#C8C8D4] shadow-md" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Two Halves of the 3D Cake */}
          <div className="relative flex items-end justify-center">
            {/* LEFT HALF */}
            <motion.div
              animate={isCut ? { x: -28, rotate: -4 } : { x: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.25 }}
              className="flex flex-col items-end"
            >
              {/* Top Tier Left */}
              <div className="relative h-20 w-26 overflow-hidden rounded-tl-3xl border-b-4 border-[#E8D6AE]/60 bg-gradient-to-b from-white via-[#F9EFFF] to-[#E9DDFB] shadow-[inset_4px_0_12px_rgba(114,81,165,0.1)] sm:w-30">
                <div className="flex justify-around px-2">
                  {[16, 22, 14].map((h, i) => (
                    <div key={i} className="w-3.5 rounded-b-full bg-white/95 shadow-sm" style={{ height: `${h}px` }} />
                  ))}
                </div>
              </div>
              {/* Bottom Tier Left */}
              <div className="relative -mt-1 flex h-24 w-36 items-center justify-end overflow-hidden rounded-tl-2xl rounded-bl-3xl border-b-4 border-[#E8D6AE] bg-gradient-to-b from-[#B69AE8] via-[#9C7BD8] to-[#7251A5] pr-2 shadow-[inset_6px_-8px_18px_rgba(43,27,66,0.22)] sm:w-40">
                <span className="font-script text-xl text-white drop-shadow sm:text-2xl">
                  Happy
                </span>
              </div>
            </motion.div>

            {/* RIGHT HALF */}
            <motion.div
              animate={isCut ? { x: 28, rotate: 4 } : { x: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.25 }}
              className="flex flex-col items-start"
            >
              {/* Top Tier Right */}
              <div className="relative h-20 w-26 overflow-hidden rounded-tr-3xl border-b-4 border-[#E8D6AE]/60 bg-gradient-to-b from-white via-[#F9EFFF] to-[#E9DDFB] shadow-[inset_-4px_0_12px_rgba(114,81,165,0.1)] sm:w-30">
                <div className="flex justify-around px-2">
                  {[14, 22, 16].map((h, i) => (
                    <div key={i} className="w-3.5 rounded-b-full bg-white/95 shadow-sm" style={{ height: `${h}px` }} />
                  ))}
                </div>
              </div>
              {/* Bottom Tier Right */}
              <div className="relative -mt-1 flex h-24 w-36 items-center justify-start overflow-hidden rounded-tr-2xl rounded-br-3xl border-b-4 border-[#E8D6AE] bg-gradient-to-b from-[#B69AE8] via-[#9C7BD8] to-[#7251A5] pl-2 shadow-[inset_-6px_-8px_18px_rgba(43,27,66,0.22)] sm:w-40">
                <span className="font-script text-xl text-white drop-shadow sm:text-2xl">
                  Birthday Akka
                </span>
              </div>
            </motion.div>
          </div>

          {/* Cake Stand */}
          <div className="h-4 w-80 rounded-full bg-gradient-to-r from-[#E8D6AE] via-white to-[#E8D6AE] shadow-lg sm:w-96" />
          <div className="h-6 w-20 bg-gradient-to-b from-[#D4BE8D] to-[#E8D6AE] shadow-md" />
          <div className="h-3 w-40 rounded-full bg-gradient-to-r from-[#D4BE8D] via-[#E8D6AE] to-[#D4BE8D] shadow-md" />
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col items-center gap-4">
          {!isCut ? (
            <button
              type="button"
              onClick={handleCutCake}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#7251A5] to-[#B69AE8] px-8 py-3.5 text-sm font-medium text-white shadow-lg transition hover:scale-105"
            >
              <Utensils className="h-4 w-4" />
              Cut the Cake 🎂
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card flex flex-col items-center gap-4 rounded-3xl px-8 py-6 text-center"
            >
              <p className="font-serif text-2xl font-bold text-[#7251A5] sm:text-3xl">
                May all your dreams come true, Akka! 💜✨
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleNextPage}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#7251A5] to-[#B69AE8] px-7 py-3 text-sm font-medium text-white shadow-lg transition hover:scale-105"
                >
                  Open Next Surprise
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsCut(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#B69AE8] px-4 py-2.5 text-xs font-medium text-[#7251A5] transition hover:bg-[#E9DDFB]/60"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Cake
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
