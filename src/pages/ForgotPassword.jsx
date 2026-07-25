import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { validateEmail } from '../utils/validators';
import { AuthLayout } from '../components/AuthLayout';
import { AnimatedButton } from '../components/AnimatedButton';
import { LoadingOverlay } from '../components/LoadingOverlay';
import { FunnyResultAnimation } from '../components/FunnyResultAnimation';
import { ErrorCard } from '../components/ErrorCard';
import { JsonViewer } from '../components/JsonViewer';
import { Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [animationState, setAnimationState] = useState(null);
  const [backendError, setBackendError] = useState(null);
  const [rawResponseData, setRawResponseData] = useState(null);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setBackendError(null);
    setRawResponseData(null);
    setAnimationState(null);

    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      return;
    }

    setEmailError(null);
    setIsLoading(true);

    try {
      const res = await authService.forgotPassword({
        email: email.trim().toLowerCase()
      });

      setRawResponseData(res);
      setIsLoading(false);
      setAnimationState('success');

    } catch (err) {
      setIsLoading(false);
      setBackendError(err);
      setRawResponseData(err.response?.data || null);
      setAnimationState('failure');
    }
  };

  const handleAnimationComplete = () => {
    if (animationState === 'success') {
      setIsSent(true);
      toast.success('Password reset token issued by backend!');
    }
    setAnimationState(null);
  };

  return (
    <AuthLayout
      title="Forgot Password Test"
      subtitle="Verify backend POST /api/auth/forgot-password endpoint"
    >
      <div className="relative">
        <LoadingOverlay isVisible={isLoading} message="Requesting Password Reset Token..." />

        {/* 2-Second Funny Animation Player */}
        {animationState && (
          <FunnyResultAnimation
            type={animationState}
            onComplete={handleAnimationComplete}
            duration={2000}
          />
        )}

        {isSent && !animationState ? (
          <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
            <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto" />
            <h3 className="text-base font-bold text-white">Reset Token Sent!</h3>
            <p className="text-xs text-slate-300">
              Check your backend terminal logs or email inbox for the reset token payload.
            </p>
            <div className="pt-2">
              <Link
                to={`/reset-password?email=${encodeURIComponent(email)}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-md"
              >
                <span>Proceed to Reset Password</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-semibold text-slate-300">
                Registered Email Address <span className="text-cyan-400">*</span>
              </label>
              <div className="relative rounded-xl">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  disabled={isLoading || !!animationState}
                  className={`glass-input w-full rounded-xl py-2.5 pl-10 pr-4 text-sm placeholder-slate-500 transition-all ${
                    emailError ? 'border-rose-500/60 text-rose-200' : 'border-slate-700/60 focus:border-cyan-400'
                  }`}
                />
              </div>
              {emailError && (
                <p className="text-xs text-rose-400 font-medium flex items-center gap-1">
                  <span>⚠️</span> {emailError}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <AnimatedButton
                type="submit"
                isLoading={isLoading}
                isDisabled={isLoading || !!animationState}
                variant="primary"
              >
                <span>Send Reset Token Request</span>
                <Send className="h-4 w-4 ml-2" />
              </AnimatedButton>
            </div>

          </form>
        )}

        {/* Display Error Card after 2s animation */}
        {!animationState && backendError && (
          <ErrorCard error={backendError} onRetry={handleSubmit} />
        )}

        {/* Pretty Raw Response JSON Viewer */}
        {!animationState && rawResponseData && (
          <JsonViewer data={rawResponseData} title="Latest Backend Response Body" initialExpanded={false} />
        )}

        {/* Back to Login Link */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-center text-xs">
          <Link to="/login" className="inline-flex items-center gap-1.5 font-bold text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Login</span>
          </Link>
        </div>

      </div>
    </AuthLayout>
  );
};
