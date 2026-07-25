import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useDev } from '../hooks/useDev';
import { Header } from '../components/Header';
import { JwtInspector } from '../components/JwtInspector';
import { ApiTesterPanel } from '../components/ApiTesterPanel';
import {
  ShieldCheck,
  CheckCircle2,
  Server,
  User,
  Mail,
  Clock,
  LogOut,
  Cpu,
  Activity,
  Layers,
  Code2
} from 'lucide-react';

export const Dashboard = () => {
  const { user, token, logout } = useAuth();
  const { isBackendOnline, backendUrl } = useDev();

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Header Bar */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        
        {/* Verification Confirmed Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/40 via-slate-900/90 to-cyan-950/40 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl shadow-emerald-950/20">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>AUTHENTICATION VERIFIED SUCCESSFULLY</span>
              </div>
              
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Welcome, <span className="gradient-text-emerald">{user?.name || user?.email || 'Admin User'}</span>!
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Backend connection is active and JWT authentication flow is completely verified. Your session token is stored in client storage.
              </p>
            </div>

            {/* Logout Action */}
            <button
              onClick={logout}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold transition-all shadow-lg shadow-rose-950/30 shrink-0"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout Developer Session</span>
            </button>
          </div>
        </div>

        {/* Status Grid & User Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. Authentication Summary */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Auth Status</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-[10px] font-bold">
                VERIFIED
              </span>
            </div>

            <div className="my-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Logged In State:</span>
                <span className="text-emerald-400 font-bold">Logged In ✔</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>JWT Exists:</span>
                <span className="text-cyan-400 font-bold">{token ? 'Yes (Stored)' : 'No'}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Storage Type:</span>
                <span className="text-purple-300 font-bold">
                  {localStorage.getItem('auth_qa_token') ? 'localStorage (Remembered)' : 'sessionStorage'}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
              <Activity className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>Ready for QA debugging & API verification</span>
            </div>
          </div>

          {/* 2. Logged User Profile Metadata */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-white">Logged User Profile</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono text-[10px] font-bold uppercase">
                {user?.role || 'editor'}
              </span>
            </div>

            <div className="my-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between items-center text-slate-300 truncate">
                <span className="text-slate-400">Email:</span>
                <span className="text-white font-bold truncate max-w-[180px]">{user?.email || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">Role (Mongoose Schema):</span>
                <span className="text-purple-300 font-bold">{user?.role || 'editor'}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">Created At:</span>
                <span className="text-slate-200">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-slate-400">Last Login:</span>
                <span className="text-slate-200">{user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Just Now'}</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
              <Mail className="h-4 w-4 text-purple-400 shrink-0" />
              <span>Schema: Admin (MongoDB)</span>
            </div>
          </div>

          {/* 3. Environment & Server Metadata Panel */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-purple-400" />
                <h3 className="text-sm font-bold text-white">Environment Info</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono text-[10px] font-bold">
                VITE + REACT
              </span>
            </div>

            <div className="my-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>React Version:</span>
                <span className="text-cyan-300 font-bold">React 19 / 18</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Vite Environment:</span>
                <span className="text-purple-300 font-bold">{import.meta.env.MODE || 'development'}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300 truncate">
                <span>Backend URL:</span>
                <span className="text-amber-300 font-bold truncate max-w-[160px]" title={backendUrl}>{backendUrl}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Server Reachability:</span>
                <span className={isBackendOnline ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                  {isBackendOnline ? '🟢 Connected' : '🔴 Unreachable'}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
              <Server className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Configurable in Dev Settings</span>
            </div>
          </div>

        </div>

        {/* Client-Side JWT Inspector */}
        <JwtInspector token={token} />

        {/* Developer API Tester Suite */}
        <ApiTesterPanel />

      </main>

    </div>
  );
};
