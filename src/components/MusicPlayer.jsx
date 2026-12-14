import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ autoStart }) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const intervalRef = useRef(null);

  // Start gentle Web Audio ambient chime if no custom MP3 is provided
  const startAmbientSynth = () => {
    if (ctxRef.current) {
      if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = muted ? 0 : volume * 0.14;
    masterGain.connect(ctx.destination);

    ctxRef.current = ctx;
    gainRef.current = masterGain;

    // Gentle dreamy lavender-waltz notes (C4, E4, G4, B4, D5)
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63];
    let step = 0;

    const playNote = () => {
      if (!ctxRef.current || ctxRef.current.state !== 'running') return;
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[step % notes.length];
      step += 1;

      const now = ctx.currentTime;
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.15);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

      osc.connect(noteGain);
      noteGain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 1.85);
    };

    playNote();
    intervalRef.current = setInterval(playNote, 1100);
  };

  const stopAmbientSynth = () => {
    if (ctxRef.current && ctxRef.current.state === 'running') {
      ctxRef.current.suspend();
    }
  };

  useEffect(() => {
    if (autoStart && !playing) {
      handleToggle(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  useEffect(() => {
    const effectiveVol = muted ? 0 : volume;
    if (audioRef.current) {
      audioRef.current.volume = effectiveVol;
    }
    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.setValueAtTime(effectiveVol * 0.14, ctxRef.current.currentTime);
    }
  }, [volume, muted]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (ctxRef.current) ctxRef.current.close();
    };
  }, []);

  const handleToggle = async (forcePlay = false) => {
    const nextPlay = forcePlay ? true : !playing;
    if (nextPlay) {
      try {
        if (audioRef.current) {
          audioRef.current.volume = muted ? 0 : volume;
          await audioRef.current.play();
        } else {
          startAmbientSynth();
        }
      } catch {
        // Fallback to gentle ambient synth if /music/birthday.mp3 is not present
        startAmbientSynth();
      }
      setPlaying(true);
    } else {
      if (audioRef.current) audioRef.current.pause();
      stopAmbientSynth();
      setPlaying(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex items-center gap-2 sm:right-6 sm:bottom-6">
      {/* Optional custom MP3: place your file at public/music/birthday.mp3 */}
      <audio ref={audioRef} src="/music/birthday.mp3" loop preload="none" />

      <div className="glass-card flex items-center gap-2 rounded-full p-2 pr-3 shadow-xl">
        <button
          type="button"
          onClick={() => handleToggle(false)}
          aria-label={playing ? 'Pause background music' : 'Play background music'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#7251A5] to-[#B69AE8] text-white shadow-md transition hover:scale-105"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-label="Toggle music controls"
          className="flex cursor-pointer items-center gap-1.5 px-1 text-xs font-medium text-[#4C3275]"
        >
          <Music className={`h-3.5 w-3.5 text-[#7251A5] ${playing ? 'animate-pulse' : ''}`} />
          <span className="hidden sm:inline">{playing ? 'Playing' : 'Music'}</span>
        </button>

        {expanded && (
          <div className="flex items-center gap-2 pl-1">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="cursor-pointer text-[#7251A5]"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={muted ? 0 : volume}
              onChange={(e) => {
                setMuted(false);
                setVolume(parseFloat(e.target.value));
              }}
              aria-label="Music volume"
              className="h-1.5 w-20 cursor-pointer accent-[#7251A5]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
