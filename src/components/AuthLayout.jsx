import React from 'react';
import { Header } from './Header';
import { motion } from 'framer-motion';
import { ShieldCheck, Code, Cpu } from 'lucide-react';

export const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Dynamic Header */}
      <Header />

      {/* Ambient Glassmorphic Neon Background Spheres */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px]" />
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        
        {/* Animated Container Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          {/* Card Wrapper with Glassmorphism & Neon Glow */}
          <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl shadow-slate-950/80">
            
            {/* Glow Gradient Accent Line on Top */}
            <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

            {/* Header Titles */}
            <div className="mb-6 text-center">
              <div className="inline-flex items-center justify-center p-2.5 mb-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Cpu className="h-6 w-6" />
              </div>
              {title && (
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Page Form / Body Content */}
            {children}

          </div>

          {/* Developer QA Notice Footer */}
          <div className="mt-6 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
            <Code className="h-3.5 w-3.5 text-cyan-400" />
            <span>Auth QA Dashboard • Built for Developer API Testing</span>
          </div>

        </motion.div>
      </main>
    </div>
  );
};
