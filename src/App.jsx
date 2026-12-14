import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AmbientCanvas from './components/AmbientCanvas';
import Butterflies from './components/Butterflies';
import IntroSurprise from './components/IntroSurprise';
import HeroSection from './components/HeroSection';
import BirthdayCake from './components/BirthdayCake';
import MemoryGallery from './components/MemoryGallery';
import WhySpecial from './components/WhySpecial';
import SpecialLetter from './components/SpecialLetter';
import SecretMessage from './components/SecretMessage';
import PlayStoreSurprise from './components/PlayStoreSurprise';
import GrandFinale from './components/GrandFinale';
import MusicPlayer from './components/MusicPlayer';

const STORAGE_KEY = 'anisha_birthday_progress_v1';

export default function App() {
  const [page, setPage] = useState('intro');
  const [musicStarted, setMusicStarted] = useState(false);
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : { cakeDone: false, letterRead: false, secretUnlocked: false };
    } catch {
      return { cakeDone: false, letterRead: false, secretUnlocked: false };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const handleOpenSurprise = () => {
    setPage('hero');
    setMusicStarted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setPage('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden bg-cover bg-center bg-fixed text-[#3B265B]"
      style={{
        backgroundImage: `url(${page === 'intro' || page === 'finale' ? '/bg-1.jpg' : '/bg-2.jpg'})`,
      }}
    >
      {/* Soft lavender readability overlay */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[#F9EFFF]/55 backdrop-blur-[2px]" />

      <AmbientCanvas intensity={page === 'intro' ? 'high' : 'normal'} />
      <Butterflies />
      <MusicPlayer autoStart={musicStarted} />

      <div className="relative z-20" style={{ perspective: '1400px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, rotateY: 12, scale: 0.96 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: -12, scale: 0.96 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="w-full"
          >
            {page === 'intro' && <IntroSurprise onOpen={handleOpenSurprise} />}

            {page === 'hero' && (
              <main>
                <HeroSection
                  onBegin={() => {
                    setPage('cake');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </main>
            )}

            {page === 'cake' && (
              <main>
                <BirthdayCake
                  onWishComplete={() => setProgress((p) => ({ ...p, cakeDone: true }))}
                  onNext={() => {
                    setPage('memories');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </main>
            )}

            {page === 'memories' && (
              <main>
                <MemoryGallery
                  onNext={() => {
                    setPage('special');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </main>
            )}

            {page === 'special' && (
              <main>
                <WhySpecial
                  onNext={() => {
                    setPage('envelope');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </main>
            )}

            {page === 'envelope' && (
              <main>
                <SpecialLetter
                  mode="envelope"
                  onBreakSeal={() => {
                    setPage('letter');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </main>
            )}

            {page === 'letter' && (
              <main>
                <SpecialLetter
                  mode="letter"
                  onNext={() => {
                    setProgress((p) => ({ ...p, letterRead: true }));
                    setPage('secret');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </main>
            )}

            {page === 'secret' && (
              <main>
                <SecretMessage
                  onUnlock={() => {
                    setProgress((p) => ({ ...p, secretUnlocked: true }));
                    setPage('playstore');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </main>
            )}

            {page === 'playstore' && (
              <main>
                <PlayStoreSurprise
                  onNext={() => {
                    setPage('finale');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </main>
            )}

            {page === 'finale' && (
              <main>
                <GrandFinale onReplay={handleReplay} />
              </main>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
