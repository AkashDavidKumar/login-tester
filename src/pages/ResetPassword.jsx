import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { authService } from '../services/authService';
import { validatePassword, validateConfirmPassword } from '../utils/validators';
import { AuthLayout } from '../components/AuthLayout';
import { PasswordInput } from '../components/PasswordInput';
import { AnimatedButton } from '../components/AnimatedButton';
import { LoadingOverlay } from '../components/LoadingOverlay';
import { FunnyResultAnimation } from '../components/FunnyResultAnimation';
import { ErrorCard } from '../components/ErrorCard';
import { JsonViewer } from '../components/JsonViewer';
import { Key, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [fieldErrors, setFieldErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [animationState, setAnimationState] = useState(null);
  const [backendError, setBackendError] = useState(null);
  const [rawResponseData, setRawResponseData] = useState(null);

  // Auto populate token if passed via URL param ?token=xyz
  useEffect(() => {
    const urlToken = searchParams.get('token');
    if (urlToken) {
      setToken(urlToken);
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setBackendError(null);
    setRawResponseData(null);
    setAnimationState(null);

    const tokenErr = !token || !token.trim() ? 'Reset Token is required.' : null;
    const passErr = validatePassword(newPassword);
    const confirmErr = validateConfirmPassword(newPassword, confirmPassword);

    if (tokenErr || passErr || confirmErr) {
      setFieldErrors({
        token: tokenErr,
        newPassword: passErr,
        confirmPassword: confirmErr
      });
      return;
    }

    setFieldErrors({});
    setIsLoading(true);

    try {
      const res = await authService.resetPassword({
        token: token.trim(),
        newPassword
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
      toast.success('Password updated successfully! Please login with your new password.');
      navigate('/login');
    }
    setAnimationState(null);
  };

  return (
    <AuthLayout
      title="Reset Password Test"
      subtitle="Verify backend POST /api/auth/reset-password endpoint"
    >
      <div className="relative">
        <LoadingOverlay isVisible={isLoading} message="Updating Password on Backend..." />

        {/* 2-Second Funny Animation Player */}
        {animationState && (
          <FunnyResultAnimation
            type={animationState}
            onComplete={handleAnimationComplete}
            duration={2000}
          />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Reset Token */}
          <div className="space-y-1.5">
            <label htmlFor="token" className="block text-xs font-semibold text-slate-300">
              Reset Token <span className="text-cyan-400">*</span>
            </label>
            <div className="relative rounded-xl">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Key className="h-4 w-4" />
              </div>
              <input
                id="token"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste token or ?token= param..."
                disabled={isLoading || !!animationState}
                className={`glass-input w-full rounded-xl py-2.5 pl-10 pr-4 text-sm font-mono placeholder-slate-500 transition-all ${
                  fieldErrors.token ? 'border-rose-500/60 text-rose-200' : 'border-slate-700/60 focus:border-cyan-400'
                }`}
              />
            </div>
            {fieldErrors.token && (
              <p className="text-xs text-rose-400 font-medium flex items-center gap-1">
                <span>⚠️</span> {fieldErrors.token}
              </p>
            )}
          </div>

          {/* New Password */}
          <PasswordInput
            id="newPassword"
            name="newPassword"
            label="New Password (min 6 chars)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            error={fieldErrors.newPassword}
            required
            disabled={isLoading || !!animationState}
          />

          {/* Confirm New Password */}
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={fieldErrors.confirmPassword}
            required
            disabled={isLoading || !!animationState}
          />

          {/* Submit Button */}
          <div className="pt-2">
            <AnimatedButton
              type="submit"
              isLoading={isLoading}
              isDisabled={isLoading || !!animationState}
              variant="primary"
            >
              <span>Update Password</span>
              <ArrowRight className="h-4 w-4 ml-2" />
            </AnimatedButton>
          </div>

        </form>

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
