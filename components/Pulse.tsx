'use client';

import { motion } from 'framer-motion';

interface PulseProps {
  className?: string;
}

export default function Pulse({ className = '' }: PulseProps) {
  return (
    <motion.div
      className={`absolute inset-0 rounded-full bg-gray-200/30 ${className}`}
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.5, 0.2, 0.5],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );
}