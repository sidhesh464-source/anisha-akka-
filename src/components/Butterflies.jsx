import React from 'react';
import { motion } from 'framer-motion';

const BUTTERFLIES = [
  { id: 1, top: '14%', left: '8%', delay: 0, duration: 14, color: '#B69AE8' },
  { id: 2, top: '26%', right: '10%', delay: 2, duration: 16, color: '#E8D6AE' },
  { id: 3, top: '62%', left: '6%', delay: 4, duration: 18, color: '#7251A5' },
  { id: 4, top: '75%', right: '8%', delay: 1.5, duration: 15, color: '#B69AE8' },
];

export default function Butterflies() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {BUTTERFLIES.map((b) => (
        <motion.div
          key={b.id}
          className="absolute opacity-60"
          style={{ top: b.top, left: b.left, right: b.right }}
          animate={{
            x: [0, 35, -20, 25, 0],
            y: [0, -28, -10, -40, 0],
            rotate: [0, 8, -6, 10, 0],
          }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            delay: b.delay,
            ease: 'easeInOut',
          }}
        >
          <svg width="34" height="34" viewBox="0 0 64 64" fill="none">
            <motion.path
              d="M32 32C22 14 6 12 8 28C10 38 24 38 32 32Z"
              fill={b.color}
              fillOpacity="0.75"
              animate={{ scaleX: [1, 0.45, 1] }}
              transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '32px 32px' }}
            />
            <motion.path
              d="M32 32C42 14 58 12 56 28C54 38 40 38 32 32Z"
              fill={b.color}
              fillOpacity="0.75"
              animate={{ scaleX: [1, 0.45, 1] }}
              transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '32px 32px' }}
            />
            <motion.path
              d="M32 34C23 36 14 48 22 52C28 54 31 44 32 34Z"
              fill="#E9DDFB"
              fillOpacity="0.85"
              animate={{ scaleX: [1, 0.5, 1] }}
              transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '32px 34px' }}
            />
            <motion.path
              d="M32 34C41 36 50 48 42 52C36 54 33 44 32 34Z"
              fill="#E9DDFB"
              fillOpacity="0.85"
              animate={{ scaleX: [1, 0.5, 1] }}
              transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '32px 34px' }}
            />
            <rect x="30.5" y="22" width="3" height="20" rx="1.5" fill="#7251A5" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
