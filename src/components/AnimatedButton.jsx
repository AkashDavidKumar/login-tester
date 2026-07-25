import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export const AnimatedButton = ({
  children,
  onClick,
  type = 'button',
  isLoading = false,
  isDisabled = false,
  variant = 'primary',
  className = '',
  fullWidth = true
}) => {
  const baseStyles = 'relative inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none text-sm py-3 px-5';

  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:via-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/25 focus:ring-cyan-400',
    secondary: 'bg-slate-800/90 hover:bg-slate-700/90 text-slate-100 border border-slate-700/80 shadow-md focus:ring-slate-400',
    outline: 'bg-transparent border border-cyan-500/50 hover:bg-cyan-500/10 text-cyan-300 hover:text-cyan-200 focus:ring-cyan-400',
    danger: 'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-lg shadow-rose-600/25 focus:ring-rose-400',
    success: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-600/25 focus:ring-emerald-400'
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isLoading || isDisabled}
      whileHover={{ scale: isDisabled || isLoading ? 1 : 1.01 }}
      whileTap={{ scale: isDisabled || isLoading ? 1 : 0.98 }}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin text-current" />
          <span>Processing...</span>
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};
