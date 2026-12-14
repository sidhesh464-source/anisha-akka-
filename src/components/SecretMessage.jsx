import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Lock, Unlock, Heart, Eye, EyeOff } from 'lucide-react';
import { SECRET_PHOTO } from '../data/memories';

const ACCEPTED_PASSWORDS = ['1217', 'anisha', 'dec17'];

export default function SecretMessage({ onUnlock }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = password.trim().toLowerCase();
    if (ACCEPTED_PASSWORDS.includes(cleaned)) {
      setUnlocked(true);
      setError('');
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#B69AE8', '#E9DDFB', '#FFFFFF', '#E8D6AE'],
      });
      if (onUnlock) onUnlock();
    } else {
      setError('Not quite! Hint: Your birthday month & day (1217) 💜');
    }
  };

  return (
    <section className="relative z-30 bg-gradient-to-b from-white via-[#F9EFFF] to-[#E9DDFB] px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E9DDFB] px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-[#7251A5]">
            {unlocked ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            Secret Vault
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#4C3275] sm:text-5xl">
            There’s one more surprise waiting for you...
          </h2>
        </motion.div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {!unlocked ? (
              <motion.form
                key="locked"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card mx-auto max-w-md rounded-3xl p-8"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B69AE8] to-[#7251A5] text-white shadow-lg">
                  <Lock className="h-7 w-7" />
                </div>
                <p className="mb-5 text-sm text-[#6B5094]">
                  Enter the secret code to unlock this memory.
                  <br />
                  <span className="text-xs text-[#7251A5]/80">
                    (Hint: Your birthday — <strong>1217</strong>)
                  </span>
                </p>

                <div className="relative flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter secret code..."
                    aria-label="Secret password"
                    className="w-full rounded-full border border-[#B69AE8]/60 bg-white/80 py-3 pr-11 pl-5 text-sm text-[#4C3275] placeholder-[#7251A5]/45 focus:border-[#7251A5] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 cursor-pointer text-[#7251A5]/70 hover:text-[#7251A5]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {error && <p className="mt-3 text-xs font-medium text-[#7251A5]">{error}</p>}

                <button
                  type="submit"
                  className="mt-5 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#7251A5] to-[#B69AE8] py-3 text-sm font-medium text-white shadow-md transition hover:scale-[1.02]"
                >
                  Unlock Surprise 💜
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="glass-card mx-auto max-w-xl overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                <div className="mx-auto mb-5 max-w-xs overflow-hidden rounded-2xl border-4 border-white shadow-xl">
                  <img
                    src={SECRET_PHOTO}
                    alt="Precious childhood memory of Anisha Akka"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="inline-flex items-center gap-1.5 text-[#7251A5]">
                  <Heart className="h-5 w-5 fill-[#B69AE8]" />
                  <span className="font-script text-2xl font-bold">Unlocked with Love</span>
                  <Heart className="h-5 w-5 fill-[#B69AE8]" />
                </div>
                <p className="mt-3 font-serif text-lg leading-relaxed text-[#4C3275] sm:text-xl">
                  “From this sweet little angel to the incredible woman you are today —
                  I am so proud to be your brother. Keep shining, Anisha Akka!”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
