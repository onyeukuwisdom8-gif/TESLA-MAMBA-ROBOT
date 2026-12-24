import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Eye, EyeOff, KeyRound, Loader2, Lock, ShieldCheck } from 'lucide-react';
import type { ToastType } from '@/components/Toast';

interface Props {
  notify: (type: ToastType, message: string) => void;
  children: ReactNode;
}

type GateState =
  | { kind: 'loading' }
  | { kind: 'setup'; canSetup: boolean }
  | { kind: 'locked'; lockedUntil: string | null }
  | { kind: 'unlocked' }
  | { kind: 'error'; message: string };

interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  placeholder: string;
  required?: boolean;
  autoFocus?: boolean;
  inputClassName?: string;
}

function PasswordInput({
  label,
  value,
  onChange,
  autoComplete,
  placeholder,
  required,
  autoFocus,
  inputClassName = 'py-2.5',
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const action = visible ? 'Hide' : 'Show';

  return (
    <div className="relative">
      <input
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        autoFocus={autoFocus}
        aria-label={label}
        className={`w-full rounded-lg border border-border bg-surface pl-3 pr-12 text-sm text-ink ${inputClassName}`}
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={`${action} ${label}`}
        aria-pressed={visible}
        title={`${action} password`}
        className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-ink-soft transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
      >
        {visible ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
      </button>
    </div>
  );
}

async function api(path: string, body?: Record<string, unknown>) {
  const response = await fetch(path, {
    method: body ? 'POST' : 'GET',
    cache: 'no-store',
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
}

export default function AdminPasswordGate({ notify, children }: Props) {
  const [state, setState] = useState<GateState>({ kind: 'loading' });
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [current, setCurrent] = useState('');
  const [busy, setBusy] = useState(false);
  const [showChange, setShowChange] = useState(false);

  const refresh = useCallback(async () => {
    const { ok, data } = await api('/api/nova/admin-password/status');
    if (!ok) {
      setState({ kind: 'error', message: data?.error || 'Unable to check the admin panel lock.' });
      return;
    }
    const d = data.data ?? {};
    if (!d.configured) setState({ kind: 'setup', canSetup: Boolean(d.canSetup) });
    else if (d.unlocked) setState({ kind: 'unlocked' });
    else setState({ kind: 'locked', lockedUntil: d.lockedUntil ?? null });
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const submitSetup = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) { notify('error', 'Password must be at least 8 characters.'); return; }
    if (password !== confirm) { notify('error', 'Passwords do not match.'); return; }
    setBusy(true);
    const { ok, data } = await api('/api/nova/admin-password/setup', { password, confirmPassword: confirm });
    setBusy(false);
    setPassword(''); setConfirm('');
    if (!ok) { notify('error', data?.error || 'Could not set the admin password.'); void refresh(); return; }
    notify('success', 'Admin panel password set. Keep it safe — it is not stored anywhere you can read it back.');
    setState({ kind: 'unlocked' });
  };

  const submitUnlock = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { ok, data } = await api('/api/nova/admin-password/unlock', { password });
    setBusy(false);
    setPassword('');
    if (!ok) {
      const extra = data?.attemptsRemaining != null ? ` ${data.attemptsRemaining} attempt(s) left.` : '';
      notify('error', `${data?.error || 'Wrong admin panel password.'}${extra}`);
      void refresh();
      return;
    }
    setState({ kind: 'unlocked' });
  };

  const submitChange = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) { notify('error', 'New password must be at least 8 characters.'); return; }
    if (password !== confirm) { notify('error', 'Passwords do not match.'); return; }
    setBusy(true);
    const { ok, data } = await api('/api/nova/admin-password/change', {
      currentPassword: current, newPassword: password, confirmPassword: confirm,
    });
    setBusy(false);
    setCurrent(''); setPassword(''); setConfirm('');
    if (!ok) { notify('error', data?.error || 'Could not change the admin password.'); return; }
    notify('success', 'Admin panel password changed. Other unlocked sessions are now locked.');
    setShowChange(false);
  };

  const lockNow = async () => {
    await api('/api/nova/admin-password/lock', {});
    setShowChange(false);
    setState({ kind: 'locked', lockedUntil: null });
  };

  if (state.kind === 'unlocked') {
    return (
      <div>
        <div className="flex flex-wrap items-center justify-end gap-2 px-3 pt-3">
          <button type="button" onClick={() => setShowChange((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink">
            <KeyRound className="h-3.5 w-3.5" /> Change admin password
          </button>
          <button type="button" onClick={() => void lockNow()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink">
            <Lock className="h-3.5 w-3.5" /> Lock admin panel
          </button>
        </div>
        {showChange && (
          <form onSubmit={submitChange} className="mx-3 mt-3 grid gap-2 rounded-xl border border-border bg-surface-2 p-4 sm:grid-cols-3">
            <PasswordInput label="current password" autoComplete="current-password" value={current} onChange={setCurrent}
              placeholder="Current password" required inputClassName="py-2" />
            <PasswordInput label="new password" autoComplete="new-password" value={password} onChange={setPassword}
              placeholder="New password (min 8)" required inputClassName="py-2" />
            <PasswordInput label="confirm new password" autoComplete="new-password" value={confirm} onChange={setConfirm}
              placeholder="Confirm new password" required inputClassName="py-2" />
            <button type="submit" disabled={busy}
              className="rounded-lg bg-gold-300 px-4 py-2 text-sm font-bold text-navy-950 disabled:opacity-60 sm:col-span-3">
              {busy ? 'Saving…' : 'Save new admin password'}
            </button>
          </form>
        )}
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface-2 p-7 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-300/15 text-gold-300">
          {state.kind === 'loading' ? <Loader2 className="h-6 w-6 animate-spin" /> : <ShieldCheck className="h-6 w-6" />}
        </div>
        {state.kind === 'loading' && <p className="mt-4 text-sm text-ink-soft/70">Checking admin panel lock…</p>}
        {state.kind === 'error' && (
          <>
            <h2 className="mt-4 text-lg font-bold text-ink">Admin panel unavailable</h2>
            <p className="mt-2 text-sm text-ink-soft/70">{state.message}</p>
            <button type="button" onClick={() => void refresh()}
              className="mt-5 rounded-lg bg-gold-300 px-4 py-2 text-sm font-bold text-navy-950">Try again</button>
          </>
        )}
        {state.kind === 'setup' && (
          <>
            <h2 className="mt-4 text-lg font-bold text-ink">Set admin panel password</h2>
            <p className="mt-2 text-sm text-ink-soft/70">
              This password is the only lock for the Super Admin — no email login.
              Warning: no password is set yet, so set it now before anyone else does.
            </p>
            {state.canSetup ? (
              <form onSubmit={submitSetup} className="mt-5 grid gap-2 text-left">
                <PasswordInput label="new admin password" autoComplete="new-password" value={password} onChange={setPassword}
                  placeholder="New admin password (min 8 characters)" required />
                <PasswordInput label="confirm admin password" autoComplete="new-password" value={confirm} onChange={setConfirm}
                  placeholder="Confirm admin password" required />
                <button type="submit" disabled={busy}
                  className="rounded-lg bg-gold-300 px-4 py-2.5 text-sm font-bold text-navy-950 disabled:opacity-60">
                  {busy ? 'Setting…' : 'Set password and unlock'}
                </button>
              </form>
            ) : (
              <p className="mt-4 text-sm font-semibold text-ink">Password setup is not available right now. Try again.</p>
            )}
          </>
        )}
        {state.kind === 'locked' && (
          <>
            <h2 className="mt-4 text-lg font-bold text-ink">Admin panel locked</h2>
            <p className="mt-2 text-sm text-ink-soft/70">Enter only the admin password to continue. No email needed.</p>
            {state.lockedUntil && (
              <p className="mt-2 text-sm font-semibold text-ink">
                Locked until {new Date(state.lockedUntil).toLocaleTimeString()} after too many wrong attempts.
              </p>
            )}
            <form onSubmit={submitUnlock} className="mt-5 grid gap-2 text-left">
              <PasswordInput label="admin panel password" autoComplete="current-password" value={password} onChange={setPassword}
                placeholder="Admin panel password" required autoFocus />
              <button type="submit" disabled={busy}
                className="rounded-lg bg-gold-300 px-4 py-2.5 text-sm font-bold text-navy-950 disabled:opacity-60">
                {busy ? 'Unlocking…' : 'Unlock admin panel'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
