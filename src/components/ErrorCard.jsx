import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, Copy, Check, RefreshCw, HelpCircle, ShieldAlert, Cpu } from 'lucide-react';
import toast from 'react-hot-toast';

export const ErrorCard = ({ error, onRetry }) => {
  const [copied, setCopied] = useState(false);

  if (!error) return null;

  // Extract status code & backend message
  const status = error.status || error.response?.status || (error.code === 'ECONNABORTED' ? 'TIMEOUT' : 'NETWORK_OFFLINE');
  const rawBackendData = error.response?.data || error.response || error.error?.backendMessage;
  
  let backendMessage = 'An unexpected error occurred.';
  let validationErrors = [];

  if (typeof rawBackendData === 'string') {
    backendMessage = rawBackendData;
  } else if (rawBackendData && typeof rawBackendData === 'object') {
    backendMessage = rawBackendData.message || rawBackendData.error || rawBackendData.msg || error.message || 'Backend Error';
    if (Array.isArray(rawBackendData.errors)) {
      validationErrors = rawBackendData.errors;
    }
  } else if (error.message) {
    backendMessage = error.message;
  }

  // Classify Status Code Details, Cause, & Suggested Fix
  const getClassification = (code) => {
    switch (String(code)) {
      case '400':
        return {
          title: '400 Bad Request',
          cause: 'The backend received malformed request parameters or invalid payload data.',
          fix: 'Inspect request body fields and ensure correct data types.'
        };
      case '401':
        return {
          title: '401 Unauthorized',
          cause: 'Authentication credentials (email/password) were incorrect or JWT token is expired/missing.',
          fix: 'Verify user credentials or re-authenticate to obtain a fresh JWT token.'
        };
      case '403':
        return {
          title: '403 Forbidden',
          cause: 'Your role or token lacks required permissions to access this endpoint.',
          fix: 'Ensure your account has proper Admin/Editor permissions.'
        };
      case '404':
        return {
          title: '404 Not Found',
          cause: 'The requested API route endpoint does not exist on the backend server.',
          fix: 'Verify Backend Base URL setting in Dev Settings and API endpoint path.'
        };
      case '409':
        return {
          title: '409 Conflict (Duplicate Entry)',
          cause: 'The resource already exists (e.g. Email address is already registered in MongoDB).',
          fix: 'Use a unique email address or try logging in instead.'
        };
      case '422':
        return {
          title: '422 Validation Error',
          cause: 'Payload structure passed client-side validation but failed backend Mongoose schema validation.',
          fix: 'Check required schema constraints (e.g. password length >= 6).'
        };
      case '429':
        return {
          title: '429 Too Many Requests',
          cause: 'Rate limit exceeded on backend server.',
          fix: 'Wait a moment before attempting another request.'
        };
      case '500':
        return {
          title: '500 Internal Server Error',
          cause: 'Unhandled exception or MongoDB connection failure on backend server.',
          fix: 'Inspect backend terminal logs and server stack trace.'
        };
      case '503':
        return {
          title: '503 Service Unavailable',
          cause: 'Backend server is currently down for maintenance or overloaded.',
          fix: 'Ensure backend server is running on localhost:5000.'
        };
      case 'TIMEOUT':
        return {
          title: 'Request Timeout Exceeded',
          cause: `Backend did not respond within the configured timeout period.`,
          fix: 'Increase Axios timeout in Dev Settings or check backend server responsiveness.'
        };
      case 'NETWORK_OFFLINE':
      default:
        return {
          title: 'Unable to Reach Backend',
          cause: 'No internet connection or local backend server is offline / refused connection.',
          fix: 'Verify backend server is running (`npm start` / `node server.js`) on your target port.'
        };
    }
  };

  const info = getClassification(status);

  const copyErrorDetails = () => {
    const errorText = JSON.stringify(
      {
        status,
        title: info.title,
        backendMessage,
        validationErrors,
        possibleCause: info.cause,
        suggestedFix: info.fix,
        rawError: error.message || error
      },
      null,
      2
    );

    navigator.clipboard.writeText(errorText);
    setCopied(true);
    toast.success('Error details copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="my-4 rounded-2xl border border-rose-500/40 bg-slate-900/90 p-4 sm:p-5 backdrop-blur-xl shadow-xl shadow-rose-950/20 text-slate-100"
    >
      {/* Header Badge */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <AlertOctagon className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-rose-300">
              {info.title}
            </h4>
            <span className="text-[11px] font-mono text-slate-400">
              HTTP STATUS: <span className="text-rose-400 font-bold">{status}</span>
            </span>
          </div>
        </div>

        {/* Copy Error Button */}
        <button
          type="button"
          onClick={copyErrorDetails}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white text-xs font-mono transition-colors"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Error'}</span>
        </button>
      </div>

      {/* Exact Backend Message */}
      <div className="mt-3.5 space-y-2">
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 font-mono text-xs text-rose-200">
          <span className="text-slate-500 font-bold block mb-1">REASON / BACKEND MESSAGE:</span>
          <p className="whitespace-pre-wrap font-bold">{backendMessage}</p>

          {/* Validation Errors Array display */}
          {validationErrors.length > 0 && (
            <ul className="mt-2 space-y-1 pl-4 list-disc text-amber-300">
              {validationErrors.map((err, idx) => (
                <li key={idx}>
                  {typeof err === 'string' ? err : err.msg || err.message || JSON.stringify(err)}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Possible Cause & Suggested Fix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/50">
            <span className="text-cyan-400 font-semibold flex items-center gap-1 mb-1">
              <HelpCircle className="h-3.5 w-3.5" /> Possible Cause:
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">{info.cause}</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/50">
            <span className="text-emerald-400 font-semibold flex items-center gap-1 mb-1">
              <ShieldAlert className="h-3.5 w-3.5" /> Suggested Fix:
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">{info.fix}</p>
          </div>
        </div>
      </div>

      {/* Retry Request Button */}
      {onRetry && (
        <div className="mt-4 pt-3 border-t border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onRetry}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 hover:text-cyan-200 text-xs font-bold transition-all shadow-sm shadow-cyan-500/20"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry Request</span>
          </button>
        </div>
      )}
    </motion.div>
  );
};
