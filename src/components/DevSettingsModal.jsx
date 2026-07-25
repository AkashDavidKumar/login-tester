import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDev } from '../hooks/useDev';
import { DEFAULT_API_BASE_URL } from '../config/env';
import { Settings, X, Save, RotateCcw, Clock, Link2, Sparkles, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export const DevSettingsModal = () => {
  const {
    isSettingsOpen,
    setIsSettingsOpen,
    backendUrl,
    updateBackendUrl,
    axiosTimeout,
    updateTimeout,
    skipAnimations,
    updateSkipAnimations
  } = useDev();

  const [inputUrl, setInputUrl] = useState(backendUrl);
  const [selectedTimeout, setSelectedTimeout] = useState(axiosTimeout);
  const [skipAnim, setSkipAnim] = useState(skipAnimations);

  if (!isSettingsOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    updateBackendUrl(inputUrl);
    updateTimeout(selectedTimeout);
    updateSkipAnimations(skipAnim);
    toast.success('Developer settings saved!');
    setIsSettingsOpen(false);
  };

  const handleResetDefaults = () => {
    setInputUrl(DEFAULT_API_BASE_URL);
    setSelectedTimeout(5000);
    setSkipAnim(false);
    updateBackendUrl(DEFAULT_API_BASE_URL);
    updateTimeout(5000);
    updateSkipAnimations(false);
    toast.success('Reset to default developer settings!');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl text-slate-100"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Settings className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Developer QA Settings</h3>
                <p className="text-xs text-slate-400">Configure runtime API, timeout, & animations</p>
              </div>
            </div>
            <button
              onClick={() => setIsSettingsOpen(false)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="mt-5 space-y-5">
            
            {/* 1. Editable Backend URL */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Link2 className="h-3.5 w-3.5 text-cyan-400" />
                Backend API Base URL
              </label>
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="http://localhost:5000/api/v1"
                className="glass-input w-full rounded-xl py-2.5 px-3.5 text-sm font-mono"
              />
              <p className="text-[11px] text-slate-400">
                Updates Axios endpoint live without rebuilding. Default: <span className="font-mono text-cyan-400">{DEFAULT_API_BASE_URL}</span>
              </p>
            </div>

            {/* 2. Configurable Timeout Options */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-indigo-400" />
                Axios Request Timeout
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[1000, 3000, 5000, 10000].map((ms) => (
                  <button
                    key={ms}
                    type="button"
                    onClick={() => setSelectedTimeout(ms)}
                    className={`py-2 px-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      selectedTimeout === ms
                        ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-500/20'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
                    }`}
                  >
                    {ms / 1000}s ({ms}ms)
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Skip Funny Animations Checkbox */}
            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-amber-400" />
                <div>
                  <span className="text-xs font-bold text-white block">Skip Funny 2-Second Animations</span>
                  <span className="text-[11px] text-slate-400">Instant response display without potato/rocket delay</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={skipAnim}
                onChange={(e) => setSkipAnim(e.target.checked)}
                className="h-5 w-5 rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-cyan-400 cursor-pointer"
              />
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-cyan-500/20"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Settings</span>
                </button>
              </div>
            </div>

          </form>
        </motion.div>

      </div>
    </AnimatePresence>
  );
};
