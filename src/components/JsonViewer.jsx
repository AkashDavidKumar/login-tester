import React, { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronRight, Code } from 'lucide-react';
import toast from 'react-hot-toast';

export const JsonViewer = ({ data, title = 'JSON Response', initialExpanded = true }) => {
  const [isExpanded, setIsExpanded] = useState(initialExpanded);
  const [copied, setCopied] = useState(false);

  if (data === undefined || data === null) return null;

  const jsonString = typeof data === 'string' ? data : JSON.stringify(data, null, 2);

  const copyToClipboard = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    toast.success('JSON copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 font-mono text-xs shadow-inner">
      {/* Header Bar */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex cursor-pointer items-center justify-between bg-slate-900/90 px-3.5 py-2.5 transition-colors hover:bg-slate-800/90"
      >
        <div className="flex items-center gap-2">
          {isExpanded ? (
            <ChevronDown className="h-4 w-4 text-cyan-400" />
          ) : (
            <ChevronRight className="h-4 w-4 text-slate-400" />
          )}
          <Code className="h-3.5 w-3.5 text-purple-400" />
          <span className="font-semibold text-slate-200">{title}</span>
        </div>

        <button
          type="button"
          onClick={copyToClipboard}
          className="flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-1 text-[11px] text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Copied' : 'Copy JSON'}</span>
        </button>
      </div>

      {/* Expandable Syntax-Highlighted Body */}
      {isExpanded && (
        <div className="max-h-80 overflow-auto p-3.5 text-slate-300 leading-relaxed">
          <pre className="whitespace-pre-wrap break-all text-[11px]">
            {jsonString}
          </pre>
        </div>
      )}
    </div>
  );
};
