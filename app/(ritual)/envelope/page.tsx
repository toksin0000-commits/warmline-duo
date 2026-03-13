'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';

export default function EnvelopePage() {
  const router = useRouter();
  const [isOpening, setIsOpening] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const envelopeRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const rotateX = useTransform(dragY, [-100, 100], [30, -30]);
  const rotateY = useTransform(dragX, [-100, 100], [-30, 30]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpening) {
        handleOpen();
      }
    }, 6000);

    const hintTimer = setTimeout(() => setShowHint(false), 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hintTimer);
    };
  }, [isOpening]);

  const handleOpen = () => {
    if (isOpening) return;
    
    setIsOpening(true);
    setTimeout(() => router.push('/envelope/open'), 1400);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (envelopeRef.current && !isOpening) {
      const rect = envelopeRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setRotation({ x: y * 20, y: x * -20 });
    }
  };

  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      {/* Film-grain overlay */}
      <div className="absolute inset-0 bg-grain opacity-15" />
      
      {/* Dynamic lighting */}
      <div className="absolute inset-0 bg-light-glow" />
      
      {/* Vignette effect */}
      <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.03)]" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl"
        >
          {/* Envelope container with 3D tilt */}
          <motion.div
  style={{ 
    rotateX: rotation.x, 
    rotateY: rotation.y,
    x: dragX,      // ← přidáno sem
    y: dragY       // ← přidáno sem
  }}
  className="relative mb-16 cursor-pointer perspective-1000"
  onClick={handleOpen}
  drag
  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
  dragElastic={0.1}
  whileDrag={{ scale: 1.05 }}
>
            {/* Cinematic shadows */}
            <motion.div 
              className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-[120%] h-20 bg-gradient-to-t from-black/10 via-black/5 to-transparent blur-3xl rounded-full"
              animate={isOpening ? { opacity: 0, scale: 1.5 } : {}}
            />
            
            {/* The envelope - movie quality */}
            <motion.div
              animate={isOpening ? {
                rotateY: 180,
                scale: 1.2,
                opacity: 0.9,
                transition: { duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }
              } : {}}
              className="relative w-80 h-60 mx-auto"
            >
              {/* 3D envelope with multiple layers */}
              <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-2xl">
                <defs>
                  <linearGradient id="env3d" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#F8F9FA" />
                  </linearGradient>
                  <filter id="depth3d">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
                    <feOffset in="blur" dx="4" dy="4" result="offsetBlur" />
                    <feMerge>
                      <feMergeNode in="offsetBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <clipPath id="envelopeClip">
                    <rect x="10" y="8" width="140" height="104" rx="8" />
                  </clipPath>
                </defs>

                {/* Stínová vrstva */}
                <rect x="14" y="12" width="140" height="104" rx="8" fill="rgba(0,0,0,0.03)" filter="url(#depth3d)" />
                
                {/* Hlavní tělo */}
                <rect x="10" y="8" width="140" height="104" fill="url(#env3d)" stroke="#E0E4E9" strokeWidth="1.2" rx="8" />
                
                {/* Horní klopa s 3D transformací */}
                <motion.polygon 
                  points="10,8 80,36 150,8" 
                  fill="url(#env3d)" 
                  stroke="#E0E4E9" 
                  strokeWidth="1.2"
                  animate={isOpening ? { 
                    rotateX: 120,
                    y: -20,
                  } : {}}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  style={{ originY: 0, originX: 80 }}
                />
                
                {/* Spodní část */}
                <polygon points="10,112 80,84 150,112" fill="url(#env3d)" stroke="#E0E4E9" strokeWidth="1.2" />
                
                {/* Dekorativní prvky */}
                <circle cx="80" cy="58" r="2" fill="#E0E4E9" opacity="0.2" />
                <circle cx="80" cy="58" r="6" fill="none" stroke="#E0E4E9" strokeWidth="0.5" opacity="0.1" />
                
                {/* Animované linky */}
                <motion.line 
                  x1="10" y1="8" x2="150" y2="112" 
                  stroke="#E0E4E9" 
                  strokeWidth="0.8" 
                  strokeDasharray="6 6"
                  animate={{ strokeDashoffset: [0, 100] }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                />
                <motion.line 
                  x1="150" y1="8" x2="10" y2="112" 
                  stroke="#E0E4E9" 
                  strokeWidth="0.8" 
                  strokeDasharray="6 6"
                  animate={{ strokeDashoffset: [100, 0] }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                />
              </svg>

              {/* Glow effect on hover */}
              <motion.div 
                className="absolute inset-0 rounded-2xl"
                whileHover={{ boxShadow: "0 0 60px 20px rgba(224,228,233,0.4)" }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </motion.div>

          {/* Instructional text with kinetic typography */}
          <AnimatePresence>
            {!isOpening && showHint && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center space-y-4"
              >
                <motion.p 
                  className="text-sm text-[#9AA6B2] tracking-[0.3em] uppercase font-light kinetic-text"
                  whileHover={{ letterSpacing: "0.5em" }}
                >
                  Touch the envelope
                </motion.p>
                
                <motion.div 
                  className="flex justify-center space-x-2"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-1 h-1 bg-[#9AA6B2] rounded-full" />
                  <div className="w-1 h-1 bg-[#9AA6B2] rounded-full" />
                  <div className="w-1 h-1 bg-[#9AA6B2] rounded-full" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {isOpening && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <motion.p 
                className="text-sm text-[#9AA6B2] tracking-[0.3em] uppercase font-light"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Revealing...
              </motion.p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}