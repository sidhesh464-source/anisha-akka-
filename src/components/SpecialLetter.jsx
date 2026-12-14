import React from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Heart, ArrowRight } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../data/memories';

export default function SpecialLetter({ mode = 'envelope', onBreakSeal, onNext }) {
  return (
    <section className="relative z-30 flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#E9DDFB]/70 via-[#F9EFFF] to-white px-4 py-16 sm:px-6">
      <div className="mx-auto w-full max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E9DDFB] px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-[#7251A5]">
            <MailOpen className="h-3.5 w-3.5" /> Handwritten Note
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#4C3275] sm:text-5xl">
            A Special Letter For Anisha Akka
          </h2>
          <p className="mt-3 text-sm text-[#6B5094] sm:text-base">
            {mode === 'letter'
              ? 'Read slowly — every word is from my heart.'
              : 'Tap the purple wax seal to open your letter.'}
          </p>
        </motion.div>

        <div className="mt-10 flex flex-col items-center justify-center">
          {mode === 'envelope' ? (
            <motion.button
              type="button"
              onClick={onBreakSeal}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Open birthday letter envelope"
              className="group relative flex h-64 w-full max-w-md cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-[#E8D6AE] bg-gradient-to-br from-[#F9EFFF] via-white to-[#E9DDFB] p-8 shadow-[0_20px_50px_rgba(114,81,165,0.2)]"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 border-b border-[#B69AE8]/40 bg-gradient-to-b from-[#E9DDFB]/60 to-transparent" />

              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#E8D6AE] bg-gradient-to-br from-[#7251A5] to-[#4C3275] text-white shadow-[0_8px_25px_rgba(114,81,165,0.45)]"
              >
                <Heart className="h-8 w-8 fill-[#E8D6AE] text-[#E8D6AE]" />
              </motion.div>

              <p className="relative z-10 mt-5 font-script text-2xl text-[#4C3275]">
                For Anisha Akka 💜
              </p>
              <span className="relative z-10 mt-1 text-xs font-medium tracking-widest uppercase text-[#7251A5]/75">
                Click to Break Seal
              </span>
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full rounded-3xl border border-[#E8D6AE]/80 bg-gradient-to-b from-[#FFFDF9] to-[#F9EFFF]/70 p-6 text-left shadow-[0_24px_60px_rgba(114,81,165,0.18)] sm:p-12"
            >
              <div className="space-y-4">
                {LETTER_PARAGRAPHS.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: idx * 0.22 }}
                    className={`whitespace-pre-line font-script text-2xl leading-relaxed sm:text-[26px] ${
                      idx === 0 || idx === LETTER_PARAGRAPHS.length - 1
                        ? 'font-bold text-[#7251A5]'
                        : 'text-[#4C3275]'
                    }`}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {onNext && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#7251A5] to-[#B69AE8] px-8 py-3.5 text-sm font-medium text-white shadow-lg transition hover:scale-105"
                  >
                    Next Surprise
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
