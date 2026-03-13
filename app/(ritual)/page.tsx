'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

export default function RitualPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<'initial' | 'dot' | 'envelope'>('initial');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const envelopeRotate = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const envelopeScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.1]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.97, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Sekvence jako v prémiových filmech
    const timer1 = setTimeout(() => setPhase('dot'), 900);
    const timer2 = setTimeout(() => setPhase('envelope'), 2700);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleEnvelopeClick = () => {
    router.push('/envelope');
  };

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen bg-white overflow-hidden"
      style={{ opacity: backgroundOpacity.get() }}
    >
      {/* Ultra-jemné dynamické pozadí */}
      <div className="absolute inset-0 bg-grain opacity-20" />
      
      {/* Parallax vrstvy */}
      <motion.div 
        className="absolute inset-0"
        style={{
          x: mousePosition.x * -20,
          y: mousePosition.y * -20,
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-[800px] bg-gradient-to-b from-[#F5F7FA] via-transparent to-transparent opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-[800px] bg-gradient-to-t from-[#F5F7FA] via-transparent to-transparent opacity-30" />
      </motion.div>

      {/* Floating orbs (inspirováno MrBeast luxusní grafikou) */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-[20%] left-[10%] w-96 h-96 rounded-full bg-gradient-to-br from-[#E8ECF0] to-[#D0D8E0] opacity-10 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-[#D0D8E0] to-[#E8ECF0] opacity-10 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
        />
      </div>

      {/* Obsah */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {phase === 'initial' && (
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              className="text-center"
            >
              <div className="relative">
                <div className="w-1.5 h-1.5 mx-auto bg-[#9AA6B2] rounded-full" />
                <motion.div 
                  className="absolute inset-0 w-1.5 h-1.5 mx-auto bg-[#9AA6B2] rounded-full"
                  animate={{ scale: [1, 3, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}

          {phase === 'dot' && (
            <motion.div
              key="dot"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.8, transition: { duration: 0.4 } }}
              className="text-center"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="w-3 h-3 mx-auto bg-gradient-to-br from-[#5B6876] to-[#9AA6B2] rounded-full" />
                <motion.div 
                  className="absolute inset-0 w-3 h-3 mx-auto bg-[#5B6876] rounded-full"
                  animate={{ scale: [1, 4, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
              </motion.div>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 0.45, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xs text-[#9AA6B2] mt-12 tracking-[0.3em] uppercase font-light"
              >
                Something beautiful is approaching
              </motion.p>
            </motion.div>
          )}

          {phase === 'envelope' && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center cursor-pointer group"
              onClick={handleEnvelopeClick}
            >
              {/* Envelope with 3D parallax */}
              <motion.div
                style={{
                  rotateX: mousePosition.y * 5,
                  rotateY: mousePosition.x * -5,
                  scale: envelopeScale,
                }}
                className="relative mb-16 perspective-1000"
              >
                {/* Multiple shadows for depth */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-64 h-16 bg-gradient-to-t from-black/5 to-transparent blur-2xl rounded-full" />
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-56 h-12 bg-black/5 blur-xl rounded-full" />
                
                {/* The envelope itself */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-64 h-48 mx-auto"
                >
                  {/* Ultra-realistická obálka s vrstvami */}
                  <svg viewBox="0 0 120 90" className="w-full h-full drop-shadow-2xl">
                    <defs>
                      <linearGradient id="envGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#F5F7FA" />
                      </linearGradient>
                      <linearGradient id="envShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(0,0,0,0.02)" />
                        <stop offset="100%" stopColor="rgba(0,0,0,0.06)" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Hlavní tělo s gradientem */}
                    <rect x="8" y="6" width="104" height="78" fill="url(#envGradient)" stroke="#E0E4E9" strokeWidth="1" rx="6" filter="url(#glow)" />
                    
                    {/* Vnitřní stín */}
                    <rect x="8" y="6" width="104" height="78" fill="url(#envShadow)" rx="6" />
                    
                    {/* Horní klopa s 3D efektem */}
                    <motion.polygon 
                      points="8,6 60,28 112,6" 
                      fill="url(#envGradient)" 
                      stroke="#E0E4E9" 
                      strokeWidth="1"
                      style={{ originY: 0 }}
                      whileHover={{ rotateX: -15 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {/* Spodní část */}
                    <polygon points="8,84 60,62 112,84" fill="url(#envGradient)" stroke="#E0E4E9" strokeWidth="1" />
                    
                    {/* Detailní linky (kinetic) */}
                    <motion.line 
                      x1="8" y1="6" x2="112" y2="84" 
                      stroke="#E0E4E9" 
                      strokeWidth="0.8" 
                      strokeDasharray="5 4"
                      animate={{ strokeDashoffset: [0, 50] }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.line 
                      x1="112" y1="6" x2="8" y2="84" 
                      stroke="#E0E4E9" 
                      strokeWidth="0.8" 
                      strokeDasharray="5 4"
                      animate={{ strokeDashoffset: [50, 0] }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    />
                    
                    {/* Jemné tečky pro texturu */}
                    <circle cx="60" y1="45" r="1" fill="#E0E4E9" opacity="0.3" />
                  </svg>

                  {/* Pulzující glow efekt */}
                  <motion.div 
                    className="absolute inset-0 rounded-3xl"
                    animate={{ 
                      boxShadow: [
                        "0 0 0 0 rgba(224,228,233,0)",
                        "0 0 40px 10px rgba(224,228,233,0.3)",
                        "0 0 0 0 rgba(224,228,233,0)"
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </motion.div>
              </motion.div>

              {/* Text s kinetickou typografií */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-3"
              >
                <motion.p 
                  className="text-xs text-[#9AA6B2] tracking-[0.4em] uppercase font-light kinetic-text"
                  whileHover={{ letterSpacing: "0.6em", color: "#5B6876" }}
                >
                  Click to begin
                </motion.p>
                
                <motion.div 
                  className="flex justify-center space-x-1"
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {[0, 1, 2].map((i) => (
                    <div 
                      key={i} 
                      className="w-1 h-1 bg-[#9AA6B2] rounded-full"
                      style={{ animationDelay: `${i * 200}ms` }}
                    />
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ultra-minimal footer */}
        <motion.div 
          className="absolute bottom-8 left-0 right-0 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 2 }}
        >
          <p className="text-[10px] text-[#9AA6B2] tracking-[0.3em] uppercase">
            WarmLine Duo · a letter from nowhere
          </p>
        </motion.div>
      </div>
    </div>
  );
}