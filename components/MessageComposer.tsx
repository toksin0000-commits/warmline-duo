'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

interface MessageComposerProps {
  onClose?: () => void;
}

export default function MessageComposer({ onClose }: MessageComposerProps) {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedMessage = message.trim();
    if (trimmedMessage.length < 3) {
      setError('Message is too short (minimum 3 characters)');
      return;
    }

    setSending(true);
    setError('');

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmedMessage })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSent(true);
        setTimeout(() => {
          if (onClose) {
            onClose();
          } else {
            router.push('/');
          }
        }, 2200);
      } else {
        setError(data.error || 'Something went wrong');
        setSending(false);
      }
    } catch (err) {
      setError('Failed to connect to server');
      setSending(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="glass-panel rounded-3xl p-16 text-center"
          >
            <div className="relative mb-8">
              <motion.div 
                className="w-24 h-24 mx-auto bg-gradient-to-br from-[#E8ECF0] to-[#D0D8E0] rounded-3xl flex items-center justify-center"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 1.5 }}
              >
                <svg className="w-12 h-12 text-[#5B6876]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 6L9 17L4 12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
              
              <motion.div 
                className="absolute inset-0 rounded-3xl"
                animate={{ 
                  boxShadow: [
                    "0 0 0 0 rgba(90,104,118,0.2)",
                    "0 0 60px 20px rgba(90,104,118,0.1)",
                    "0 0 0 0 rgba(90,104,118,0.2)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            
            <motion.h3 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl text-[#1A1E24] font-light mb-3"
            >
              Message sent
            </motion.h3>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              className="text-sm text-[#9AA6B2]"
            >
              Your words are on their way...
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="composer"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="glass-panel rounded-3xl p-10 md:p-14"
          >
            <h2 className="text-2xl text-center text-[#1A1E24] font-light mb-10">
              Write a message for someone unknown
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message..."
                  className="w-full h-44 p-6 bg-[#F8F9FA] border border-[#E0E4E9] rounded-2xl resize-none focus:outline-none focus:border-[#9AA6B2] focus:bg-white transition-all duration-500 text-[#1A1E24] placeholder-[#9AA6B2] text-lg"
                  maxLength={200}
                  disabled={sending}
                />
                
                <motion.div 
                  className="absolute bottom-4 right-4 text-xs text-[#9AA6B2] bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full"
                  animate={message.length > 180 ? { color: "#E67E22" } : {}}
                >
                  <span className={message.length > 180 ? 'text-[#E67E22]' : ''}>
                    {message.length}
                  </span>
                  /200
                </motion.div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-[#E67E22] text-sm text-center bg-[#FEF6E9] p-4 rounded-xl"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <motion.button
                  type="button"
                  onClick={onClose}
                  className="px-10 py-4 bg-[#F8F9FA] text-[#5B6876] rounded-xl text-sm font-medium hover:bg-[#F0F2F5] transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={sending}
                >
                  Back
                </motion.button>
                
                <motion.button
                  type="submit"
                  disabled={sending || message.trim().length < 3}
                  className="relative px-12 py-4 bg-[#1A1E24] text-white rounded-xl text-sm font-medium overflow-hidden disabled:bg-[#E0E4E9] disabled:cursor-not-allowed group"
                  whileHover={!sending && message.trim().length >= 3 ? { scale: 1.02 } : {}}
                  whileTap={!sending && message.trim().length >= 3 ? { scale: 0.98 } : {}}
                >
                  <span className="relative z-10">
                    {sending ? 'Sending...' : 'Send'}
                  </span>
                  {!sending && message.trim().length >= 3 && (
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-[#2A2E34] to-[#1A1E24]"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                </motion.button>
              </div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                className="text-xs text-center text-[#9AA6B2] mt-8"
              >
                Your message is anonymous · {200 - message.length} characters remaining
              </motion.p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}