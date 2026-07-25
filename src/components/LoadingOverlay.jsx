import React from 'react';
import { motion } from 'framer-motion';
import { Loader2, Server, ShieldCheck } from 'lucide-react';

export const LoadingOverlay = ({ isVisible, message = 'Connecting to Authentication Backend...' }) => {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-30 flex flex-col items-center justify-center rounded-3xl bg-slate-950/80 backdrop-blur-md p-6 text-center"
    >
      <div className="relative mb-4 flex items-center justify-center">
        <div className="absolute h-16 w-16 rounded-full bg-cyan-500/20 animate-ping" />
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-lg shadow-cyan-500/30">
          <Loader2 className="h-7 w-7 text-cyan-400 animate-spin" />
        </div>
      </div>

      <h3 className="text-base font-bold text-white mb-1">
        Request In Flight
      </h3>
      <p className="text-xs text-slate-400 font-mono max-w-xs">
        {message}
      </p>

      <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] text-cyan-300">
        <Server className="h-3 w-3" />
        <span>Preventing Duplicate Submissions</span>
      </div>
    </motion.div>
  );
};
