import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDev } from '../hooks/useDev';
import { Sparkles, AlertTriangle } from 'lucide-react';

export const FunnyResultAnimation = ({
  type = 'success', // 'success' | 'failure'
  onComplete,
  duration = 2000
}) => {
  const { skipAnimations } = useDev();

  // Pick a random funny animation preset
  const [preset] = useState(() => {
    const successPresets = [
      { id: 'potato', emoji: '🥔', title: 'Happy Dancing Potato!', subtitle: 'Backend Auth Verified 🎉', bg: 'from-amber-500/20 to-emerald-500/20' },
      { id: 'rocket', emoji: '🚀', title: 'Rocket Launch Successful!', subtitle: 'Payload Delivered to Backend', bg: 'from-cyan-500/20 to-blue-500/20' },
      { id: 'sunglasses', emoji: '😎', title: 'Smooth Authentication!', subtitle: 'Access Token Granted', bg: 'from-purple-500/20 to-pink-500/20' },
      { id: 'frog', emoji: '🐸', title: 'Dancing Frog Celebration!', subtitle: 'Session Established Successfully', bg: 'from-emerald-500/20 to-teal-500/20' }
    ];

    const failurePresets = [
      { id: 'crying_potato', emoji: '😭🥔', title: 'Crying Potato Error!', subtitle: 'Backend Rejected Credentials', bg: 'from-rose-500/20 to-amber-500/20' },
      { id: 'penguin', emoji: '🐧💥', title: 'Penguin Slipped On Code!', subtitle: 'API Request Tripped Up', bg: 'from-rose-500/20 to-indigo-500/20' },
      { id: 'monkey', emoji: '🙈', title: 'Monkey Covered Its Face!', subtitle: 'Authentication Refused', bg: 'from-orange-500/20 to-rose-500/20' },
      { id: 'crash', emoji: '😵💻', title: 'System Glitch / Crash!', subtitle: 'Parsing Error Response...', bg: 'from-purple-500/20 to-rose-500/20' }
    ];

    const pool = type === 'success' ? successPresets : failurePresets;
    return pool[Math.floor(Math.random() * pool.length)];
  });

  useEffect(() => {
    if (skipAnimations) {
      if (onComplete) onComplete();
      return;
    }

    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, duration);

    return () => clearTimeout(timer);
  }, [skipAnimations, duration, onComplete]);

  if (skipAnimations) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', damping: 15 }}
      className={`relative my-4 flex flex-col items-center justify-center p-6 rounded-2xl border border-slate-700/60 bg-gradient-to-br ${preset.bg} backdrop-blur-xl text-center shadow-xl`}
    >
      {/* Floating Animated Emoji */}
      <motion.div
        animate={
          type === 'success'
            ? { y: [0, -12, 0], rotate: [0, 10, -10, 0] }
            : { x: [-8, 8, -8, 8, 0], rotate: [0, -5, 5, 0] }
        }
        transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
        className="text-6xl mb-3 drop-shadow-lg select-none"
      >
        {preset.emoji}
      </motion.div>

      <div className="flex items-center gap-1.5 mb-1">
        {type === 'success' ? (
          <Sparkles className="h-4 w-4 text-emerald-400" />
        ) : (
          <AlertTriangle className="h-4 w-4 text-rose-400" />
        )}
        <h3 className="text-base font-extrabold text-white">
          {preset.title}
        </h3>
      </div>

      <p className="text-xs font-mono text-slate-300">
        {preset.subtitle}
      </p>

      {/* Progress Bar (2-second count) */}
      <div className="w-full bg-slate-900/80 h-1.5 rounded-full overflow-hidden mt-4 border border-slate-700/50">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: duration / 1000, ease: 'linear' }}
          className={`h-full ${type === 'success' ? 'bg-gradient-to-r from-emerald-400 to-cyan-400' : 'bg-gradient-to-r from-rose-500 to-amber-500'}`}
        />
      </div>
      <span className="text-[10px] text-slate-400 mt-1 font-mono">
        Playing 2s QA Animation... (Skip in Dev Settings)
      </span>
    </motion.div>
  );
};
