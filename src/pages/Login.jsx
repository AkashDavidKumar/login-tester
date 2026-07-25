import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/authService';
import { validateEmail, validatePassword } from '../utils/validators';
import { AuthLayout } from '../components/AuthLayout';
import { PasswordInput } from '../components/PasswordInput';
import { AnimatedButton } from '../components/AnimatedButton';
import { LoadingOverlay } from '../components/LoadingOverlay';
import { FunnyResultAnimation } from '../components/FunnyResultAnimation';
import { ErrorCard } from '../components/ErrorCard';
import { JsonViewer } from '../components/JsonViewer';
import { Mail, Key, UserCheck, Sparkles, ArrowRight, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

export const Login = () => {
  const navigate = useNavigate();
  const { isAuthenticated, loginSuccess } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [animationState, setAnimationState] = useState(null); // 'success' | 'failure' | null
  const [backendError, setBackendError] = useState(null);
  const [rawResponseData, setRawResponseData] = useState(null);
  const [pendingAuthResult, setPendingAuthResult] = useState(null);

  // Auto redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Test credentials filler (uses seeded admin superadmin email)
  const handleFillTestUser = () => {
    setEmail('info.focus360degree@gmail.com');
    setPassword('password123');
    setFieldErrors({});
    toast.success('Test credentials populated (Superadmin)!');
  };

  const handleLoginSubmit = async (e) => {
    if (e) e.preventDefault();
    setBackendError(null);
    setRawResponseData(null);
    setAnimationState(null);

    // 1. Client-Side Validation
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);

    if (emailErr || passErr) {
      setFieldErrors({ email: emailErr, password: passErr });
      return;
    }

    setFieldErrors({});
    setIsLoading(true);

    try {
      // 2. Call Axios Auth Service
      const res = await authService.login({
        email: email.trim().toLowerCase(),
        password
      });

      setRawResponseData(res);

      const token = res.token || res.jwt || res.accessToken || res.data?.token || res.data?.jwt || res.data?.accessToken;
      const user = res.user || res.admin || res.data?.user || res.data?.admin || { email: email.trim().toLowerCase(), role: 'superadmin' };

      setPendingAuthResult({ token, user });

      // Trigger 2s Funny Success Animation
      setIsLoading(false);
      setAnimationState('success');

    } catch (err) {
      setIsLoading(false);
      setPendingAuthResult(null);
      setBackendError(err);
      setRawResponseData(err.response?.data || null);

      // Trigger 2s Funny Failure Animation first!
      setAnimationState('failure');
    }
  };

  const handleAnimationComplete = () => {
    if (animationState === 'success' && pendingAuthResult) {
      loginSuccess(pendingAuthResult.token, pendingAuthResult.user, rememberMe);
      toast.success('Login Successful! Welcome to Auth QA Dashboard.');
      navigate('/dashboard');
    } else if (animationState === 'failure') {
      // Animation completes: error card is now displayed automatically
    }
    setAnimationState(null);
  };

  return (
    <AuthLayout
      title="Developer Login Test"
      subtitle="Verify backend POST /api/v1/auth/login endpoint"
    >
      <div className="relative">
        <LoadingOverlay isVisible={isLoading} message="Authenticating with MongoDB Admin Schema..." />

        {/* Fill Test Credentials Button */}
        <div className="mb-4 flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
          <span className="text-slate-400 font-mono">QA Quick Fill:</span>
          <button
            type="button"
            onClick={handleFillTestUser}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 font-bold transition-all"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Fill Test User</span>
          </button>
        </div>

        {/* 2-Second Funny Animation Player */}
        {animationState && (
          <FunnyResultAnimation
            type={animationState}
            onComplete={handleAnimationComplete}
            duration={2000}
          />
        )}

        {/* Main Login Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          
          {/* Email Field */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-semibold text-slate-300">
              Email Address <span className="text-cyan-400">*</span>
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
                placeholder="info.focus360degree@gmail.com"
                disabled={isLoading || !!animationState}
                className={`glass-input w-full rounded-xl py-2.5 pl-10 pr-4 text-sm placeholder-slate-500 transition-all ${
                  fieldErrors.email ? 'border-rose-500/60 text-rose-200' : 'border-slate-700/60 focus:border-cyan-400'
                }`}
              />
            </div>
            {fieldErrors.email && (
              <p className="text-xs text-rose-400 font-medium flex items-center gap-1">
                <span>⚠️</span> {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Password Field */}
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
            required
            disabled={isLoading || !!animationState}
          />

          {/* Remember Me & Forgot Password Links */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.value)}
                disabled={isLoading || !!animationState}
                className="h-4 w-4 rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-cyan-400 cursor-pointer"
              />
              <span>Remember Me (localStorage)</span>
            </label>

            <Link
              to="/forgot-password"
              className="font-semibold text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <AnimatedButton
              type="submit"
              isLoading={isLoading}
              isDisabled={isLoading || !!animationState}
              variant="primary"
            >
              <span>Authenticate & Login</span>
              <ArrowRight className="h-4 w-4 ml-2" />
            </AnimatedButton>
          </div>

        </form>

        {/* Display Backend Error Card after 2s animation */}
        {!animationState && backendError && (
          <ErrorCard error={backendError} onRetry={handleLoginSubmit} />
        )}

        {/* Pretty Raw Response JSON Viewer */}
        {!animationState && rawResponseData && (
          <JsonViewer data={rawResponseData} title="Latest Backend Response Body" initialExpanded={false} />
        )}

        {/* Register Navigation Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
          Don't have an account on backend yet?{' '}
          <Link to="/register" className="font-bold text-cyan-400 hover:text-cyan-300 hover:underline">
            Register New Account
          </Link>
        </div>

      </div>
    </AuthLayout>
  );
};
