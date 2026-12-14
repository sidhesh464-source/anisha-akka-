import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera, Sparkles, Play, Pause, Maximize2, ArrowRight } from 'lucide-react';
import { MEMORIES } from '../data/memories';

export default function MemoryGallery({ onNext }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!autoPlay || lightboxOpen) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % MEMORIES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [autoPlay, lightboxOpen]);

  const goPrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? MEMORIES.length - 1 : prev - 1));
  };

  const goNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % MEMORIES.length);
  };

  const active = MEMORIES[currentIndex];

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 70 : -70,
      opacity: 0,
      scale: 0.94,
      rotate: dir > 0 ? 2 : -2,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
    exit: (dir) => ({
      x: dir > 0 ? -70 : 70,
      opacity: 0,
      scale: 0.94,
      rotate: dir > 0 ? -2 : 2,
      transition: { duration: 0.35, ease: 'easeIn' },
    }),
  };

  return (
    <section className="relative z-30 overflow-hidden bg-gradient-to-b from-[#E9DDFB]/60 via-[#F9EFFF] to-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E9DDFB] px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-[#7251A5]">
            <Camera className="h-3.5 w-3.5" /> Scrapbook
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#4C3275] sm:text-5xl">
            Our Beautiful Memories
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#6B5094] sm:text-base">
            Every photograph holds a story, a smile, and a moment we will treasure forever.
          </p>
        </motion.div>

        {/* One-by-One Fixed-Size Polaroid Showcase */}
        <div className="relative mx-auto mt-10 flex w-full max-w-[340px] flex-col items-center sm:max-w-[390px]">
          <div className="relative w-full">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative w-full rounded-3xl bg-white p-3.5 pb-6 shadow-[0_20px_50px_rgba(114,81,165,0.2)] ring-2 ring-[#E8D6AE]/60 sm:p-4 sm:pb-7"
              >
                {/* Fixed-size photo frame */}
                <div
                  onClick={() => setLightboxOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setLightboxOpen(true)}
                  aria-label={`View ${active.title} full screen`}
                  className="group relative h-[360px] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#F9EFFF] sm:h-[420px]"
                >
                  <img
                    src={active.src}
                    alt={active.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1B42]/40 via-transparent to-transparent" />

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium tracking-wide text-[#7251A5] shadow-sm backdrop-blur-sm">
                    <Sparkles className="h-3 w-3 text-[#C5A467]" />
                    {active.tag}
                  </span>

                  <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#7251A5] shadow-md backdrop-blur-sm transition group-hover:scale-110">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>

                {/* Caption */}
                <div className="mt-4 px-1 text-center">
                  <h3 className="font-script text-3xl font-bold text-[#4C3275]">
                    {active.title}
                  </h3>
                  <p className="mt-1.5 min-h-[40px] text-xs leading-relaxed text-[#6B5094] sm:text-sm">
                    {active.caption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls: Prev / Counter + Play-Pause / Next */}
          <div className="mt-6 flex w-full items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous memory"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#B69AE8]/60 bg-white text-[#7251A5] shadow-md transition hover:bg-[#E9DDFB]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 rounded-full bg-white/85 px-4 py-2 shadow-sm ring-1 ring-[#E9DDFB]">
              <span className="text-xs font-semibold text-[#4C3275]">
                {currentIndex + 1} / {MEMORIES.length}
              </span>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? 'Pause slideshow' : 'Play slideshow'}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#E9DDFB] text-[#7251A5] transition hover:bg-[#B69AE8] hover:text-white"
              >
                {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next memory"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#B69AE8]/60 bg-white text-[#7251A5] shadow-md transition hover:bg-[#E9DDFB]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="mt-5 flex max-w-full items-center justify-center gap-2 overflow-x-auto py-1">
            {MEMORIES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to ${item.title}`}
                className={`h-12 w-10 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                  idx === currentIndex
                    ? 'scale-110 border-[#7251A5] shadow-md'
                    : 'border-white/80 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ))}
          </div>

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#7251A5] to-[#B69AE8] px-8 py-3.5 text-sm font-medium text-white shadow-lg transition hover:scale-105"
            >
              Next Surprise
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1233]/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photo"
              className="absolute top-4 right-4 cursor-pointer rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"
            >
              <X className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-3xl bg-white p-3.5 shadow-2xl"
            >
              <img
                src={active.src}
                alt={active.title}
                className="max-h-[70vh] w-full rounded-2xl object-contain"
              />
              <div className="mt-3 text-center">
                <h3 className="font-script text-3xl text-[#4C3275]">{active.title}</h3>
                <p className="mt-1 text-xs text-[#6B5094] sm:text-sm">{active.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
