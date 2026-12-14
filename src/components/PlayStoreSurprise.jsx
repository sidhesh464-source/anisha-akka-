import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Star, ShieldCheck, Download, CheckCircle2, ArrowRight, Heart, Sparkles } from 'lucide-react';
import { SECRET_PHOTO } from '../data/memories';

export default function PlayStoreSurprise({ onNext }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'downloading' | 'installing' | 'installed'
  const [progress, setProgress] = useState(0);
  const [mbInfo, setMbInfo] = useState('83.5 MB');

  const handleInstall = async () => {
    if (status !== 'idle') return;
    setStatus('downloading');
    setProgress(0);

    try {
      const response = await fetch('/Siro.apk');
      if (!response.ok || !response.body) throw new Error('Download failed');

      const total = Number(response.headers.get('content-length')) || 83548293;
      const reader = response.body.getReader();
      const chunks = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        const pct = Math.min(100, Math.round((received / total) * 100));
        setProgress(pct);
        setMbInfo(`${(received / (1024 * 1024)).toFixed(1)} / ${(total / (1024 * 1024)).toFixed(1)} MB`);
      }

      const blob = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Siro.apk';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      setStatus('installing');
      setTimeout(() => {
        setStatus('installed');
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#B69AE8', '#E9DDFB', '#FFFFFF', '#E8D6AE', '#01875F'],
        });
      }, 1200);
    } catch {
      // Fallback direct download if streaming fails
      const link = document.createElement('a');
      link.href = '/Siro.apk';
      link.download = 'Siro.apk';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setProgress(100);
      setStatus('installed');
    }
  };

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <section className="relative z-30 flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B1B42] via-[#5B3D8C] to-[#B69AE8] px-4 py-12 text-[#202124]">
      {/* 3D Ambient Glowing Orbs */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-[#E8D6AE]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-[#E9DDFB]/30 blur-3xl" />

      <div style={{ perspective: '1200px' }} className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          whileHover={{ rotateY: 2, rotateX: -2 }}
          transition={{ duration: 0.6 }}
          className="relative w-full rounded-3xl border border-white/60 bg-white/95 p-6 shadow-[0_28px_70px_rgba(32,16,56,0.45)] backdrop-blur-xl"
        >
          {/* Play Store Header */}
          <div className="mb-5 flex items-center justify-between border-b border-purple-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-[#7251A5] via-[#B69AE8] to-[#E8D6AE] text-white shadow-md">
                <Heart className="h-4 w-4 fill-white" />
              </div>
              <span className="text-sm font-bold tracking-tight text-[#4C3275]">
                Google Play
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#E9DDFB] to-[#F9EFFF] px-3 py-1 text-[11px] font-semibold text-[#7251A5] ring-1 ring-[#B69AE8]/40">
              <Sparkles className="h-3 w-3 text-[#C5A467]" />
              Special Gift App
            </span>
          </div>

          {/* App Info with Circular Play Store Progress Ring */}
          <div className="flex items-center gap-4">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
              {(status === 'downloading' || status === 'installing') && (
                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="#E9DDFB"
                    strokeWidth="5"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="#01875F"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-150"
                  />
                </svg>
              )}
              <img
                src={SECRET_PHOTO}
                alt="Anisha Akka App Icon"
                className={`rounded-2xl object-cover shadow-lg ring-2 ring-[#B69AE8]/50 transition-all duration-300 ${
                  status === 'downloading' || status === 'installing' ? 'h-16 w-16' : 'h-20 w-20'
                }`}
              />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-xl font-bold leading-tight text-[#3B265B]">
                Anisha Akka’s World 💜
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#01875F]">
                Siro.apk • Made with Love
              </p>
              <p className="mt-1 text-[11px] text-gray-500">
                {status === 'downloading'
                  ? `Downloading ${mbInfo}`
                  : status === 'installing'
                  ? 'Installing package...'
                  : 'Contains endless love • No ads'}
              </p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mt-5 grid grid-cols-3 divide-x divide-purple-100 rounded-2xl bg-gradient-to-r from-[#F9EFFF] via-white to-[#E9DDFB]/60 py-3 text-center ring-1 ring-purple-100">
            <div>
              <div className="flex items-center justify-center gap-0.5 text-sm font-bold text-[#4C3275]">
                5.0 <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              </div>
              <div className="text-[11px] text-[#6B5094]">1M+ love</div>
            </div>
            <div>
              <div className="text-sm font-bold text-[#4C3275]">83.5 MB</div>
              <div className="text-[11px] text-[#6B5094]">Dec 17 Ed.</div>
            </div>
            <div>
              <div className="text-sm font-bold text-[#4C3275]">Rated 5+</div>
              <div className="text-[11px] text-[#6B5094]">For Everyone</div>
            </div>
          </div>

          {/* Install Button / Live Progress */}
          <div className="mt-6">
            {status === 'idle' && (
              <motion.button
                type="button"
                onClick={handleInstall}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#01875F] to-[#00A876] py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(1,135,95,0.35)] transition"
              >
                <Download className="h-4 w-4" />
                Install Siro.apk
              </motion.button>
            )}

            {(status === 'downloading' || status === 'installing') && (
              <div className="space-y-2 rounded-2xl bg-[#F9EFFF] p-4 ring-1 ring-[#B69AE8]/40">
                <div className="flex items-center justify-between text-xs font-semibold text-[#4C3275]">
                  <span>
                    {status === 'downloading'
                      ? `Downloading Siro.apk...`
                      : 'Installing Anisha Akka’s World...'}
                  </span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white shadow-inner">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#01875F] via-[#7251A5] to-[#B69AE8]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.15 }}
                  />
                </div>
              </div>
            )}

            {status === 'installed' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid grid-cols-2 gap-3"
              >
                <a
                  href="/Siro.apk"
                  download="Siro.apk"
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#01875F] bg-white py-3 text-sm font-semibold text-[#01875F] shadow-sm transition hover:bg-[#E6F4EA]"
                >
                  Open
                </a>

                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7251A5] via-[#9C7BD8] to-[#B69AE8] py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </motion.div>
            )}
          </div>

          {/* Play Protect */}
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#6B5094]">
            <ShieldCheck className="h-4 w-4 text-[#01875F]" />
            <span>Verified by Brother’s Love Protect</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
