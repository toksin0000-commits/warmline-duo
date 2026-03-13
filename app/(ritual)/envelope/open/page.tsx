'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import MessageComposer from '@/components/MessageComposer';

interface MessageData {
  type?: string;
  message?: string;
  received?: boolean;
}

export default function OpenPage() {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasMessage, setHasMessage] = useState(false);
  const [showComposer, setShowComposer] = useState(false);

  useEffect(() => {
    if (hasMessage) return;
    
    setHasMessage(true);
    fetch('/api/today')
      .then(res => res.json())
      .then((data: MessageData) => {
        if (data.type === 'seed' || data.type === 'human') {
          setMessage(data.message || 'Empty message');
        } else if (data.received) {
          setMessage('You already opened your letter today. Come back tomorrow.');
        } else {
          setMessage('Something went wrong. Try again.');
        }
        setLoading(false);
      })
      .catch(() => {
        setMessage('Something went wrong. Try again.');
        setLoading(false);
      });
  }, [hasMessage]);

  if (loading) {
    return (
      <div className="relative min-h-screen bg-white overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-30" />
        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="relative">
              <div className="w-16 h-16 border-2 border-gray-200 border-t-gray-400 rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 bg-white/50 rounded-full blur-sm" />
              </div>
            </div>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6, y: 0 }}
              className="mt-6 text-xs text-gray-400 tracking-widest uppercase"
            >
              Loading message
            </motion.p>
          </div>
        </div>
      </div>
    );
  }

  if (showComposer) {
    return (
      <div className="relative min-h-screen bg-white overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-30" />
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <MessageComposer onClose={() => setShowComposer(false)} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-30" />
      
      {/* Jemné gradienty */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-gray-50/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-gray-50/50 to-transparent" />
      
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg w-full"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100/50 p-8 md:p-10">
            <div className="text-center">
              {/* Ikona s jemnou animací */}
              <motion.div
                animate={{ 
                  y: [0, -4, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-20 h-20 mx-auto mb-8 text-gray-300"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" />
                  <path d="M22 7L12 13L2 7" stroke="currentColor" />
                </svg>
              </motion.div>

              {/* Zpráva s citací */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-10"
              >
                <div className="relative">
                  <span className="absolute -top-4 left-0 text-4xl text-gray-200 font-serif">"</span>
                  <p className="text-gray-700 text-lg leading-relaxed px-6 font-light">
                    {message}
                  </p>
                  <span className="absolute -bottom-8 right-0 text-4xl text-gray-200 font-serif">"</span>
                </div>
              </motion.div>

              {/* Akční tlačítka */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col space-y-3"
              >
                <button
                  onClick={() => setShowComposer(true)}
                  className="group relative px-8 py-4 bg-gray-900 text-white rounded-2xl text-sm font-medium hover:bg-gray-800 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10">Write a response</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                
                <button
                  onClick={() => router.push('/')}
                  className="px-8 py-3 text-gray-500 rounded-2xl text-sm hover:text-gray-700 hover:bg-gray-50 transition-all duration-300"
                >
                  Maybe later
                </button>
              </motion.div>
            </div>
          </div>

          {/* Patička */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.6 }}
            className="text-center text-xs text-gray-400 mt-8 tracking-wide"
          >
            WarmLine Duo · an anonymous letter for you
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}