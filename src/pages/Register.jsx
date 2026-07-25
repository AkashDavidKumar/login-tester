import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { validateName, validateEmail, validatePassword, validateConfirmPassword } from '../utils/validators';
import { AuthLayout } from '../components/AuthLayout';
import { PasswordInput } from '../components/PasswordInput';
import { AnimatedButton } from '../components/AnimatedButton';
import { LoadingOverlay } from '../components/LoadingOverlay';
import { FunnyResultAnimation } from '../components/FunnyResultAnimation';
import { ErrorCard } from '../components/ErrorCard';
import { JsonViewer } from '../components/JsonViewer';
import { User, Mail, ArrowRight, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [fieldErrors, setFieldErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [animationState, setAnimationState] = useState(null); // 'success' | 'failure' | null
  const [backendError, setBackendError] = useState(null);
  const [rawResponseData, setRawResponseData] = useState(null);

  const handleRegisterSubmit = async (e) => {
    if (e) e.preventDefault();
    setBackendError(null);
    setRawResponseData(null);
    setAnimationState(null);

    // 1. Client-Side Validation (Strict)
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    const confirmErr = validateConfirmPassword(password, confirmPassword);

    if (nameErr || emailErr || passErr || confirmErr) {
      setFieldErrors({
        name: nameErr,
        email: emailErr,
        password: passErr,
        confirmPassword: confirmErr
      });
      return;
    }

    setFieldErrors({});
    setIsLoading(true);

    try {
      // 2. Call Axios Auth Service (No role selection passed - backend Admin schema assigns default role "editor")
      const res = await authService.register({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password
      });

      setRawResponseData(res);
      setIsLoading(false);
      setAnimationState('success');

    } catch (err) {
      setIsLoading(false);
      setBackendError(err);
      setRawResponseData(err.response?.data || null);

      // 2s Funny Failure animation
      setAnimationState('failure');
    }
  };

  const handleAnimationComplete = () => {
    if (animationState === 'success') {
      toast.success('Registration Successful! Please login with your credentials.');
      navigate('/login');
    }
    setAnimationState(null);
  };

  return (
    <AuthLayout
      title="Developer Register Test"
      subtitle="Verify backend POST /api/auth/register endpoint"
    >
      <div className="relative">
        <LoadingOverlay isVisible={isLoading} message="Creating Admin Account in MongoDB Schema..." />

        {/* 2-Second Funny Animation Player */}
        {animationState && (
          <FunnyResultAnimation
            type={animationState}
            onComplete={handleAnimationComplete}
            duration={2000}
          />
        )}

        {/* Main Register Form (Only Name, Email, Password, Confirm Password) */}
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-xs font-semibold text-slate-300">
              Full Name <span className="text-cyan-400">*</span>
            </label>
            <div className="relative rounded-xl">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Mercer"
                disabled={isLoading || !!animationState}
                className={`glass-input w-full rounded-xl py-2.5 pl-10 pr-4 text-sm placeholder-slate-500 transition-all ${
                  fieldErrors.name ? 'border-rose-500/60 text-rose-200' : 'border-slate-700/60 focus:border-cyan-400'
                }`}
              />
            </div>
            {fieldErrors.name && (
              <p className="text-xs text-rose-400 font-medium flex items-center gap-1">
                <span>⚠️</span> {fieldErrors.name}
              </p>
            )}
          </div>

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
                placeholder="developer@qa.com"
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

          {/* Password */}
          <PasswordInput
            id="password"
            name="password"
            label="Password (min 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
            required
            disabled={isLoading || !!animationState}
          />

          {/* Confirm Password */}
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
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
              <span>Register Developer Account</span>
              <ArrowRight className="h-4 w-4 ml-2" />
            </AnimatedButton>
          </div>

        </form>

        {/* Display Error Card after 2s animation */}
        {!animationState && backendError && (
          <ErrorCard error={backendError} onRetry={handleRegisterSubmit} />
        )}

        {/* Pretty Raw Response JSON Viewer */}
        {!animationState && rawResponseData && (
          <JsonViewer data={rawResponseData} title="Latest Backend Response Body" initialExpanded={false} />
        )}

        {/* Login Link Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
          Already registered on backend?{' '}
          <Link to="/login" className="font-bold text-cyan-400 hover:text-cyan-300 hover:underline">
            Proceed to Login
          </Link>
        </div>

      </div>
    </AuthLayout>
  );
};
