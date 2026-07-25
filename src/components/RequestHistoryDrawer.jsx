import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDev } from '../hooks/useDev';
import { exportLogsAsJson, exportLogsAsTxt } from '../utils/exportLogs';
import { X, Trash2, Download, Copy, Check, Terminal, ChevronDown, ChevronRight, Clock, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

export const RequestHistoryDrawer = () => {
  const { requestLogs, clearLogs, isHistoryOpen, setIsHistoryOpen } = useDev();
  const [expandedId, setExpandedId] = useState(null);
  const [copiedCurlId, setCopiedCurlId] = useState(null);

  if (!isHistoryOpen) return null;

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const copyCurl = (e, curl, id) => {
    e.stopPropagation();
    navigator.clipboard.writeText(curl);
    setCopiedCurlId(id);
    toast.success('cURL command copied to clipboard!');
    setTimeout(() => setCopiedCurlId(null), 2000);
  };

  const getStatusColor = (status) => {
    if (typeof status === 'number') {
      if (status >= 200 && status < 300) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      if (status >= 400 && status < 500) return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      if (status >= 500) return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
    }
    return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm">
        
        {/* Backdrop overlay click to close */}
        <div className="flex-1" onClick={() => setIsHistoryOpen(false)} />

        {/* Drawer Slide-in Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-2xl bg-slate-900 border-l border-slate-800 flex flex-col h-full shadow-2xl text-slate-100"
        >
          {/* Header Bar */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                  API Request History
                  <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                    {requestLogs.length} logged
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Live Postman-style developer network interceptor
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={clearLogs}
                disabled={requestLogs.length === 0}
                className="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 hover:text-rose-300 text-slate-400 border border-slate-700 transition-colors disabled:opacity-40"
                title="Clear Log History"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsHistoryOpen(false)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Export Action Controls */}
          <div className="px-4 py-2.5 bg-slate-950/40 border-b border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400 font-mono">Export QA Logs:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => exportLogsAsJson(requestLogs)}
                disabled={requestLogs.length === 0}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-mono transition-colors disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5 text-cyan-400" />
                <span>JSON</span>
              </button>
              <button
                onClick={() => exportLogsAsTxt(requestLogs)}
                disabled={requestLogs.length === 0}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-mono transition-colors disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5 text-purple-400" />
                <span>TXT</span>
              </button>
            </div>
          </div>

          {/* Log List Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono">
            {requestLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center text-slate-500">
                <Terminal className="h-12 w-12 mb-3 text-slate-700 stroke-[1.5]" />
                <p className="text-sm font-semibold">No API Requests Logged Yet</p>
                <p className="text-xs max-w-xs mt-1">
                  Perform authentication operations or API tester actions to populate live logs here.
                </p>
              </div>
            ) : (
              requestLogs.map((log) => {
                const isExpanded = expandedId === log.id;
                return (
                  <div
                    key={log.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/90 overflow-hidden shadow-sm transition-all"
                  >
                    {/* Log Item Header Row */}
                    <div
                      onClick={() => toggleExpand(log.id)}
                      className="p-3 flex items-center justify-between cursor-pointer hover:bg-slate-850 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-cyan-400 shrink-0" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" />
                        )}

                        <span className="font-bold text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                          {log.method}
                        </span>

                        <span className="text-xs font-semibold text-slate-200 truncate max-w-[200px] sm:max-w-xs">
                          {log.endpoint}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-[11px] px-2 py-0.5 rounded font-bold border ${getStatusColor(log.status)}`}>
                          {log.status}
                        </span>

                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Clock className="h-3 w-3 text-slate-500" />
                          {log.latency}ms
                        </span>
                      </div>
                    </div>

                    {/* Expanded Detail Panel */}
                    {isExpanded && (
                      <div className="p-3.5 border-t border-slate-800/80 bg-slate-900/60 space-y-3 text-xs">
                        
                        {/* cURL Command Box */}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] font-bold text-purple-400">EQUIVALENT cURL COMMAND:</span>
                            <button
                              onClick={(e) => copyCurl(e, log.curl, log.id)}
                              className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
                            >
                              {copiedCurlId === log.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                              <span>{copiedCurlId === log.id ? 'Copied' : 'Copy cURL'}</span>
                            </button>
                          </div>
                          <pre className="p-2.5 rounded-lg bg-slate-950 text-emerald-300 text-[10px] overflow-x-auto whitespace-pre-wrap">
                            {log.curl || 'N/A'}
                          </pre>
                        </div>

                        {/* Headers & Payload */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <span className="text-[11px] font-bold text-slate-400 block mb-1">REQUEST HEADERS:</span>
                            <pre className="p-2 rounded bg-slate-950 text-slate-300 text-[10px] max-h-28 overflow-auto">
                              {JSON.stringify(log.headers, null, 2)}
                            </pre>
                          </div>
                          <div>
                            <span className="text-[11px] font-bold text-slate-400 block mb-1">PAYLOAD BODY:</span>
                            <pre className="p-2 rounded bg-slate-950 text-slate-300 text-[10px] max-h-28 overflow-auto">
                              {JSON.stringify(log.payload || '(None)', null, 2)}
                            </pre>
                          </div>
                        </div>

                        {/* Response Body */}
                        <div>
                          <span className="text-[11px] font-bold text-cyan-400 block mb-1">RESPONSE BODY:</span>
                          <pre className="p-2.5 rounded-lg bg-slate-950 text-slate-200 text-[10px] max-h-40 overflow-auto">
                            {JSON.stringify(log.response || log.error || '(Empty)', null, 2)}
                          </pre>
                        </div>

                        <div className="text-[10px] text-slate-500 font-mono">
                          Exact ISO Timestamp: {log.isoTimestamp}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
