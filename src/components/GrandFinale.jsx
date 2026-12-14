import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';

export default function GrandFinale({ onReplay }) {
  const sectionRef = useRef(null);
  const firedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !firedRef.current) {
          firedRef.current = true;
          confetti({
            particleCount: 100,
            spread: 95,
            origin: { y: 0.6 },
            colors: ['#B69AE8', '#E9DDFB', '#FFFFFF', '#E8D6AE'],
          });
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const launchFireworks = () => {
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.55 },
      colors: ['#B69AE8', '#E9DDFB', '#FFFFFF', '#E8D6AE', '#7251A5'],
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-30 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2B1B42] via-[#4C3275] to-[#231538] px-6 py-24 text-center text-white"
    >
      {/* Animated background lighting */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-80 w-80 rounded-full bg-[#B69AE8]/25 blur-[110px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-[#E8D6AE]/20 blur-[110px]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
        className="relative max-w-3xl"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs tracking-[0.2em] uppercase text-[#E9DDFB] backdrop-blur-md">
          <Sparkles className="h-4 w-4 text-[#E8D6AE]" />
          Forever & Always
        </div>

        <h2 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          Happy Birthday, Anisha Akka! 💜
        </h2>

        <div className="mt-8 space-y-4 font-sans text-base font-light leading-relaxed text-[#E9DDFB] sm:text-xl">
          <p>One lifetime, countless memories, but only one Akka.</p>
          <p className="font-medium text-white">
            You are irreplaceable.
            <br />
            You are precious.
            <br />
            You are forever special.
          </p>
        </div>

        <p className="mt-8 font-script text-4xl font-bold text-[#E8D6AE] sm:text-5xl">
          LOVE YOU ALWAYS! ❤️
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={launchFireworks}
            className="cursor-pointer rounded-full border border-white/30 bg-white/15 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/25"
          >
            Celebrate Again 🎆
          </button>
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#E9DDFB] via-white to-[#E8D6AE] px-8 py-3.5 text-sm font-semibold text-[#4C3275] shadow-lg transition hover:scale-105"
          >
            <RotateCcw className="h-4 w-4" />
            Replay Surprise
          </button>
        </div>
      </motion.div>
    </section>
  );
}
