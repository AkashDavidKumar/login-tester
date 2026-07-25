import React, { useState } from 'react';
import { decodeJwt } from '../utils/jwtDecoder';
import { JsonViewer } from './JsonViewer';
import { Eye, EyeOff, Copy, Check, Key, ShieldCheck, Clock, User, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export const JwtInspector = ({ token }) => {
  const [showToken, setShowToken] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!token) {
    return (
      <div className="p-4 rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl text-center">
        <Key className="h-8 w-8 mx-auto mb-2 text-slate-600" />
        <h4 className="text-xs font-bold text-slate-400">No JWT Token Found in Storage</h4>
        <p className="text-[11px] text-slate-500 mt-0.5">Please log in to inspect JWT header and claims payload.</p>
      </div>
    );
  }

  const decoded = decodeJwt(token);
  const maskedToken = `${token.slice(0, 16)}...${token.slice(-12)}`;

  const copyToken = () => {
    navigator.clipboard.writeText(token);
    setCopied(true);
    toast.success('JWT Token copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-xl space-y-4">
      {/* Title Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Key className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              JWT Token Inspector
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                LOCAL DECODER
              </span>
            </h3>
            <p className="text-xs text-slate-400">Client-side base64 JWT claim breakdown</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowToken(!showToken)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors"
          >
            {showToken ? <EyeOff className="h-3.5 w-3.5 text-cyan-400" /> : <Eye className="h-3.5 w-3.5 text-cyan-400" />}
            <span>{showToken ? 'Hide Raw' : 'Show Raw'}</span>
          </button>
          <button
            onClick={copyToken}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Raw Token Display Box */}
      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-purple-300 break-all leading-relaxed">
        <span className="text-[10px] font-bold text-slate-500 block mb-1">BEARER TOKEN:</span>
        {showToken ? token : maskedToken}
      </div>

      {/* Decoded Claims Summary Cards */}
      {decoded && !decoded.error ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">USER ID:</span>
              <span className="text-white font-bold truncate block">{decoded.userId}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">EMAIL CLAIM:</span>
              <span className="text-cyan-300 font-bold truncate block">{decoded.email}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">ROLE CLAIM:</span>
              <span className="text-purple-300 font-bold capitalize block">{decoded.role}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-sans">STATUS:</span>
              {decoded.isExpired ? (
                <span className="text-rose-400 font-bold block">❌ EXPIRED</span>
              ) : (
                <span className="text-emerald-400 font-bold block">🟢 VALID</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 flex items-center justify-between">
              <span className="text-slate-400 font-sans">Issued At (iat):</span>
              <span className="text-slate-200">{decoded.issuedAt}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 flex items-center justify-between">
              <span className="text-slate-400 font-sans">Expires At (exp):</span>
              <span className="text-slate-200">{decoded.expiresAt}</span>
            </div>
          </div>

          {/* Decoded Header & Payload JSON Viewers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <JsonViewer data={decoded.header} title="JWT Header (alg & typ)" initialExpanded={false} />
            <JsonViewer data={decoded.payload} title="JWT Claims Payload" initialExpanded={true} />
          </div>
        </div>
      ) : (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono">
          ⚠️ {decoded?.error || 'Could not parse JWT payload'}
        </div>
      )}
    </div>
  );
};
