'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Pulse from './Pulse';

interface EnvelopeProps {
  onLand?: () => void;
}

export default function Envelope({ onLand }: EnvelopeProps) {
  const [phase, setPhase] = useState<'far' | 'approaching' | 'landed'>('far');

  useEffect(() => {
    // Začneme hned animovat
    const timer1 = setTimeout(() => setPhase('approaching'), 100);
    const timer2 = setTimeout(() => {
      setPhase('landed');
      onLand?.();
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onLand]);

  return (
    <div className="relative flex items-center justify-center w-64 h-64">
      <motion.div
        className="relative w-40 h-32 cursor-pointer"
        initial={{ opacity: 0, scale: 0.1, x: 300, y: -200 }}
        animate={
          phase === 'far' 
            ? { opacity: 0.2, scale: 0.2, x: 200, y: -100 }
            : phase === 'approaching'
            ? {
                opacity: 1,
                scale: 1,
                x: [200, -30, 10, 0],
                y: [-100, 30, -10, 0],
                rotate: [0, -8, 8, 0],
                transition: { 
                  duration: 2.5, 
                  ease: [0.25, 0.1, 0.25, 1], // pěknější easing
                  times: [0, 0.6, 0.8, 1]
                }
              }
            : {
                scale: 1,
                x: 0,
                y: 0,
                rotate: 0,
                transition: { 
                  duration: 0.5,
                  ease: "easeOut"
                }
              }
        }
      >
        {/* SVG obálky */}
        <svg viewBox="0 0 100 80" className="w-full h-full drop-shadow-lg">
          <rect x="5" y="5" width="90" height="70" fill="white" stroke="#9ca3af" strokeWidth="1.5" rx="2" />
          <polygon points="5,5 50,30 95,5" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1.5" />
          <polygon points="5,75 50,50 95,75" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1.5" />
          <line x1="5" y1="5" x2="95" y2="75" stroke="#d1d5db" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="95" y1="5" x2="5" y2="75" stroke="#d1d5db" strokeWidth="1" strokeDasharray="3 3" />
        </svg>

        {/* Pulzování po dosednutí */}
        {phase === 'landed' && (
          <div className="absolute inset-0">
            <Pulse />
          </div>
        )}
      </motion.div>
    </div>
  );
}