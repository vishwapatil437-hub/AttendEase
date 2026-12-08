import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { LOGIN_ILLUSTRATION_URL, STUDENT_PROFILE } from '../data/attendanceData';
import { validateLoginForm } from '../utils/attendanceLogic';

interface LoginScreenProps {
  onSignIn: (rememberMe: boolean) => void;
}

type AuthMode = 'login' | 'forgot' | 'register';

export function LoginScreen({ onSignIn }: LoginScreenProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState(STUDENT_PROFILE.email);
  const [password, setPassword] = useState('vishwa@2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [illustrationError, setIllustrationError] = useState(false);

  // Forgot password & register states
  const [resetEmail, setResetEmail] = useState(STUDENT_PROFILE.email);
  const [resetSent, setResetSent] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateLoginForm(email, password);
    setEmailError(result.emailError);
    setPasswordError(result.passwordError);
    if (!result.valid) return;
    onSignIn(rememberMe);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setEmailError('Please enter a valid university email address.');
      return;
    }
    setEmailError(undefined);
    setResetSent(true);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || regPassword.trim().length < 6) {
      setRegError('Enter your full name, valid email, and a password of at least 6 characters.');
      return;
    }
    setRegError('');
    setRegSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] lg:grid lg:grid-cols-12">
      {/* Left Split-Screen Hero & Illustration Panel */}
      <section className="relative flex flex-col justify-between bg-[#1E3A8A] px-6 py-8 text-white sm:px-10 lg:col-span-6 lg:px-14 lg:py-12">
        {/* Brand lockup */}
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20 shrink-0">
            <GraduationCap className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              AttendEase
            </span>
          </div>
        </div>

        {/* Central Editorial Copy + Illustration */}
        <div className="my-8 space-y-6 lg:my-auto lg:py-8">
          <div className="max-w-lg space-y-3">
            <p className="text-sm font-medium tracking-wide text-blue-200">
              Track. Manage. Excel.
            </p>
            <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl [text-wrap:balance]">
              Smart semester attendance built for clarity.
            </h1>
            <p className="text-sm leading-relaxed text-blue-100/90 sm:text-base">
              Monitor subject-wise attendance thresholds, review class history, and export verified
              academic reports in seconds.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15 bg-white shadow-lg">
            {illustrationError ? (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#EFF6FF] p-8 text-center">
                <BookOpenCheck className="h-14 w-14 text-[#1E3A8A]" aria-hidden="true" />
                <p className="mt-3 font-display text-base font-semibold text-[#1E3A8A]">
                  AttendEase Academic Portal
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Real-time attendance tracking for {STUDENT_PROFILE.name}
                </p>
              </div>
            ) : (
              <img
                src={LOGIN_ILLUSTRATION_URL}
                alt="Student reviewing semester attendance analytics on a laptop"
                referrerPolicy="no-referrer"
                onError={() => setIllustrationError(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Quiet Semester Summary Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-blue-100">
          <span>{STUDENT_PROFILE.program} · {STUDENT_PROFILE.semester}</span>
          <span className="font-mono tabular-nums text-blue-200">
            Active Standing · 92.5% Overall
          </span>
        </div>
      </section>

      {/* Right Split-Screen Form Panel */}
      <main className="flex items-center justify-center px-4 py-10 sm:px-8 lg:col-span-6 lg:px-14">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {/* Mobile-visible compact brand mark inside card header */}
          <div className="mb-6 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E3A8A] text-white shrink-0">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-base font-bold text-[#1E3A8A] leading-none">
                AttendEase
              </p>
              <p className="mt-0.5 text-xs text-slate-500">Track. Manage. Excel.</p>
            </div>
          </div>

          {mode === 'login' && (
            <>
              <div className="mb-6 space-y-1.5">
                <p className="text-sm font-semibold text-[#3B82F6]">
                  Welcome back, Vishwa Patil!
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Welcome Back!
                </h2>
                <p className="text-sm text-slate-500">
                  Sign in to access your semester attendance dashboard and records.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email Address
                  </label>
                  <div className="relative mt-1.5">
                    <Mail
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="login-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError(undefined);
                      }}
                      placeholder="vishwapatil437@gmail.com"
                      aria-invalid={Boolean(emailError)}
                      className={`h-11 w-full rounded-lg border bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        emailError
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-300 focus:border-[#3B82F6] focus:ring-[#3B82F6]/20'
                      }`}
                    />
                  </div>
                  {emailError && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {emailError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <Lock
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (passwordError) setPasswordError(undefined);
                      }}
                      placeholder="Enter your password"
                      aria-invalid={Boolean(passwordError)}
                      className={`h-11 w-full rounded-lg border bg-white pl-10 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        passwordError
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-300 focus:border-[#3B82F6] focus:ring-[#3B82F6]/20'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {passwordError && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {passwordError}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#3B82F6]"
                    />
                    <span>Remember Me</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setEmailError(undefined);
                      setResetSent(false);
                      setMode('forgot');
                    }}
                    className="text-sm font-medium text-[#3B82F6] hover:text-[#1E3A8A] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
                New to AttendEase?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setRegError('');
                    setRegSuccess(false);
                    setMode('register');
                  }}
                  className="font-semibold text-[#1E3A8A] hover:text-[#3B82F6] hover:underline"
                >
                  Create Account
                </button>
              </p>
            </>
          )}

          {mode === 'forgot' && (
            <div className="space-y-5">
              <div>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to Sign In
                </button>
                <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  Reset Password
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your student email to receive a password recovery link.
                </p>
              </div>

              {resetSent ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 text-[#22C55E] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">Reset link sent</p>
                      <p className="mt-1 text-xs text-emerald-800">
                        Check <span className="font-medium">{resetEmail}</span> for instructions to
                        reset your password.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="reset-email"
                      className="block text-sm font-medium text-slate-700"
                    >
                      University Email Address
                    </label>
                    <input
                      id="reset-email"
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
                    />
                    {emailError && (
                      <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                        {emailError}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="h-11 w-full rounded-lg bg-[#1E3A8A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a]/90"
                  >
                    Send Recovery Link
                  </button>
                </form>
              )}
            </div>
          )}

          {mode === 'register' && (
            <div className="space-y-5">
              <div>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to Sign In
                </button>
                <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  Create Student Account
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Register with your university student email to join AttendEase.
                </p>
              </div>

              {regSuccess ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                    <p className="font-semibold">Account request verified</p>
                    <p className="mt-1 text-xs text-emerald-800">
                      Your student portal for {regName} is ready. Sign in to view your attendance.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="h-11 w-full rounded-lg bg-[#1E3A8A] px-4 text-sm font-semibold text-white hover:bg-[#1e3a8a]/90"
                  >
                    Continue to Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700">
                      Full Name
                    </label>
                    <div className="relative mt-1.5">
                      <User
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        id="reg-name"
                        type="text"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Vishwa Patil"
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 text-sm text-slate-900 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700">
                      University Email
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="student@university.edu"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-pass" className="block text-sm font-medium text-slate-700">
                      Password
                    </label>
                    <input
                      id="reg-pass"
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
                    />
                  </div>

                  {regError && (
                    <p className="text-xs font-medium text-red-600" role="alert">
                      {regError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="h-11 w-full rounded-lg bg-[#1E3A8A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a]/90"
                  >
                    Create Account
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
