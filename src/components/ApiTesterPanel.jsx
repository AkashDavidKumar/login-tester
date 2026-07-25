import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '../services/authService';
import { JsonViewer } from './JsonViewer';
import { generateCurl } from '../utils/curlGenerator';
import { getApiBaseUrl } from '../config/env';
import { Terminal, ChevronDown, ChevronUp, Play, Check, Copy, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

export const ApiTesterPanel = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeTest, setActiveTest] = useState(null);
  const [testResult, setTestResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const runTest = async (testName, testFn, method, endpoint, payload = null) => {
    setActiveTest(testName);
    setIsLoading(true);
    setTestResult(null);

    const startTime = Date.now();
    const fullUrl = `${getApiBaseUrl().replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;
    const curl = generateCurl(method, fullUrl, {}, payload);

    try {
      const data = await testFn();
      const latency = Date.now() - startTime;
      setTestResult({
        success: true,
        status: 200,
        statusText: 'OK',
        latency,
        data,
        curl,
        endpoint,
        method
      });
      toast.success(`${testName} Passed!`);
    } catch (err) {
      const latency = Date.now() - startTime;
      const status = err.response?.status || (err.code === 'ECONNABORTED' ? 'TIMEOUT' : 'NETWORK_OFFLINE');
      const responseData = err.response?.data || err.message;
      setTestResult({
        success: false,
        status,
        statusText: err.response?.statusText || 'Error',
        latency,
        data: responseData,
        error: err.message,
        curl,
        endpoint,
        method
      });
      toast.error(`${testName} Failed (${status})`);
    } finally {
      setIsLoading(false);
    }
  };

  const copyCurl = () => {
    if (testResult?.curl) {
      navigator.clipboard.writeText(testResult.curl);
      setCopiedCurl(true);
      toast.success('cURL copied!');
      setTimeout(() => setCopiedCurl(false), 2000);
    }
  };

  const tests = [
    {
      id: 'ping',
      name: 'Ping Backend Health',
      method: 'GET',
      endpoint: '/health',
      fn: () => authService.pingBackend()
    },
    {
      id: 'login',
      name: 'Test Login Endpoint',
      method: 'POST',
      endpoint: '/auth/login',
      payload: { email: 'info.focus360degree@gmail.com', password: 'password123' },
      fn: () => authService.login({ email: 'info.focus360degree@gmail.com', password: 'password123' })
    },
    {
      id: 'register',
      name: 'Test Register Endpoint',
      method: 'POST',
      endpoint: '/auth/register',
      payload: { name: 'Test Developer', email: `test_${Date.now()}@qa.com`, password: 'password123' },
      fn: () => authService.register({ name: 'Test Developer', email: `test_${Date.now()}@qa.com`, password: 'password123' })
    },
    {
      id: 'products',
      name: 'Get Products Endpoint',
      method: 'GET',
      endpoint: '/products',
      fn: () => authService.getProducts()
    },
    {
      id: 'services',
      name: 'Get Services Endpoint',
      method: 'GET',
      endpoint: '/services',
      fn: () => authService.getServices()
    },
    {
      id: 'testimonials',
      name: 'Get Testimonials Endpoint',
      method: 'GET',
      endpoint: '/testimonials',
      fn: () => authService.getTestimonials()
    },
    {
      id: 'company',
      name: 'Get Company Settings',
      method: 'GET',
      endpoint: '/settings/company',
      fn: () => authService.getCompanySettings()
    },
    {
      id: 'forgot',
      name: 'Test Forgot Password',
      method: 'POST',
      endpoint: '/auth/forgot-password',
      payload: { email: 'info.focus360degree@gmail.com' },
      fn: () => authService.forgotPassword({ email: 'info.focus360degree@gmail.com' })
    },
    {
      id: 'reset',
      name: 'Test Reset Password',
      method: 'POST',
      endpoint: '/auth/reset-password',
      payload: { token: 'demo_token_123', newPassword: 'newpassword123' },
      fn: () => authService.resetPassword({ token: 'demo_token_123', newPassword: 'newpassword123' })
    },
    {
      id: 'me',
      name: 'Get Current User (/me)',
      method: 'GET',
      endpoint: '/auth/me',
      fn: () => authService.getCurrentUser()
    },
    {
      id: 'refresh',
      name: 'Test Refresh Token',
      method: 'POST',
      endpoint: '/auth/refresh-token',
      fn: () => authService.refreshToken()
    },
    {
      id: 'protected',
      name: 'Test Protected Route',
      method: 'GET',
      endpoint: '/auth/protected-test',
      fn: () => authService.testProtectedRoute()
    },
    {
      id: 'expired',
      name: 'Test Expired Token',
      method: 'GET',
      endpoint: '/auth/test-expired-token',
      fn: () => authService.testExpiredToken()
    },
    {
      id: 'invalid',
      name: 'Test Invalid JWT',
      method: 'GET',
      endpoint: '/auth/test-invalid-jwt',
      fn: () => authService.testInvalidJwt()
    },
    {
      id: 'logout',
      name: 'Test Logout Endpoint',
      method: 'POST',
      endpoint: '/auth/logout',
      fn: () => authService.logout()
    }
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl shadow-2xl overflow-hidden my-6">
      
      {/* Collapsible Panel Header */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 flex items-center justify-between cursor-pointer bg-slate-950/80 hover:bg-slate-900 transition-colors border-b border-slate-800"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Terminal className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              Developer API Endpoint Tester
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                15 TEST SUITES
              </span>
            </h3>
            <p className="text-xs text-slate-400">Trigger individual authentication & API endpoints and inspect live responses</p>
          </div>
        </div>

        <button className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors">
          {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      {/* Collapsible Body */}
      {isOpen && (
        <div className="p-5 space-y-5">
          
          {/* Test Buttons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {tests.map((t) => (
              <button
                key={t.id}
                onClick={() => runTest(t.name, t.fn, t.method, t.endpoint, t.payload)}
                disabled={isLoading}
                className={`p-3 rounded-2xl border text-left font-mono text-xs transition-all flex flex-col justify-between ${
                  activeTest === t.name && isLoading
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 animate-pulse'
                    : 'bg-slate-950/70 hover:bg-slate-850 border-slate-800 text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {t.method}
                  </span>
                  <Play className="h-3 w-3 text-cyan-400" />
                </div>
                <span className="font-sans font-bold text-xs truncate block">{t.name}</span>
                <span className="text-[10px] text-slate-400 truncate block mt-0.5">{t.endpoint}</span>
              </button>
            ))}
          </div>

          {/* Test Execution Output Display */}
          {testResult && (
            <div className="mt-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2.5 py-1 rounded-lg font-bold border ${
                    testResult.success
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                  }`}>
                    STATUS: {testResult.status} {testResult.statusText}
                  </span>

                  <span className="text-xs text-slate-400">
                    LATENCY: <span className="text-cyan-300 font-bold">{testResult.latency}ms</span>
                  </span>
                </div>

                <button
                  onClick={copyCurl}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors"
                >
                  {copiedCurl ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedCurl ? 'Copied' : 'Copy cURL'}</span>
                </button>
              </div>

              {/* cURL Display */}
              <div>
                <span className="text-[10px] text-purple-400 font-bold block mb-1">EQUIVALENT cURL:</span>
                <pre className="p-2 rounded bg-slate-900 text-emerald-300 text-[10px] overflow-x-auto whitespace-pre-wrap">
                  {testResult.curl}
                </pre>
              </div>

              {/* JSON Response */}
              <JsonViewer data={testResult.data} title={`Response Output (${activeTest})`} initialExpanded={true} />
            </div>
          )}

        </div>
      )}
    </div>
  );
};
