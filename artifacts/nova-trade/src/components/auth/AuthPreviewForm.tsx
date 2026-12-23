import { useState } from 'react';
import { Eye, EyeOff, Play } from 'lucide-react';

interface Props {
  kind: 'sign-up' | 'sign-in';
  onSwitch: () => void;
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-6 w-6 shrink-0" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

const SETUP_MESSAGE = 'Account creation and login will open after sign-in setup is connected. This is a preview, so no account was created and nothing you typed was sent or saved.';

export default function AuthPreviewForm({ kind, onSwitch }: Props) {
  const signup = kind === 'sign-up';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [notice, setNotice] = useState('');

  const showSetupNotice = () => {
    setNotice(SETUP_MESSAGE);
    setPassword('');
    setShowPassword(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    setEmailError(emailOk ? '' : 'Enter a correct email address, like name@example.com.');
    let pwError = '';
    if (!password) pwError = 'Enter your password.';
    else if (signup && password.length < 8) pwError = 'Use at least 8 characters for your password.';
    else if (signup && !/[A-Za-z]/.test(password)) pwError = 'Add at least one letter to your password.';
    else if (signup && !/[0-9]/.test(password)) pwError = 'Add at least one number to your password.';
    setPasswordError(pwError);
    if (!emailOk || pwError) return;
    showSetupNotice();
  };

  const inputClass = 'w-full rounded-full border border-border bg-surface px-5 py-3.5 pr-12 text-base text-ink placeholder:text-ink-soft/60 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30';

  return (
    <div className="mx-auto w-full max-w-md">
      <h1 className="text-center text-[26px] font-semibold leading-tight text-ink sm:text-3xl">
        {signup ? 'Create your TESLA MAMBA ROBOT account' : 'Welcome back to TESLA MAMBA ROBOT'}
      </h1>
      <p className="mt-2 text-center text-base text-ink-soft/75">
        {signup ? 'Start your secure trading journey' : 'Sign in to access your secure account'}
      </p>

      <button
        type="button"
        onClick={() => { setEmailError(''); setPasswordError(''); showSetupNotice(); }}
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-base font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
      >
        <GoogleG />
        Continue with Google
      </button>

      <div className="my-6 flex items-center gap-4" aria-hidden="true">
        <span className="h-px flex-1 bg-border" />
        <span className="text-base text-ink-soft/70">or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={submit} noValidate>
        <label htmlFor={`${kind}-email`} className="block text-base font-medium text-ink">Email address</label>
        <input
          id={`${kind}-email`}
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
          placeholder="Enter your email address"
          autoComplete="email"
          inputMode="email"
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? `${kind}-email-error` : undefined}
          className={`${inputClass} mt-2`}
        />
        {emailError && <p id={`${kind}-email-error`} role="alert" className="mt-2 text-sm font-medium text-red-500">{emailError}</p>}

        <label htmlFor={`${kind}-password`} className="mt-6 block text-base font-medium text-ink">Password</label>
        <div className="relative mt-2">
          <input
            id={`${kind}-password`}
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
            placeholder={signup ? 'Create a password' : 'Enter your password'}
            autoComplete={signup ? 'new-password' : 'current-password'}
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? `${kind}-password-error` : signup ? `${kind}-password-hint` : undefined}
            className={inputClass}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft/70 hover:bg-surface-3 hover:text-ink"
          >
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        {signup && !passwordError && <p id={`${kind}-password-hint`} className="mt-2 text-sm text-ink-soft/70">Use at least 8 characters, with a letter and a number.</p>}
        {passwordError && <p id={`${kind}-password-error`} role="alert" className="mt-2 text-sm font-medium text-red-500">{passwordError}</p>}

        {!signup && (
          <div className="mt-3 text-right">
            <button type="button" onClick={showSetupNotice} className="text-sm font-semibold text-gold-300 underline-offset-4 hover:underline">
              Forgot password?
            </button>
          </div>
        )}

        {notice && (
          <p role="status" className="mt-6 rounded-2xl border border-gold-500/50 bg-gold-500/10 px-4 py-3 text-sm leading-relaxed text-ink">
            {notice}
          </p>
        )}

        <button
          type="submit"
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#c89b3c] px-5 py-4 text-base font-semibold text-slate-950 shadow-sm transition hover:bg-[#b58a32] focus:outline-none focus:ring-2 focus:ring-gold-500/60"
        >
          Continue
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
        </button>
      </form>

      <p className="mt-8 border-t border-border pt-6 text-center text-base text-ink-soft/75">
        {signup ? 'Already have an account? ' : 'New here? '}
        <button type="button" onClick={onSwitch} className="font-semibold text-gold-300 underline-offset-4 hover:underline">
          {signup ? 'Sign in' : 'Sign up'}
        </button>
      </p>
    </div>
  );
}
