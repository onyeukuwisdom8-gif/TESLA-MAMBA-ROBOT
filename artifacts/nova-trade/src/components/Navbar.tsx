import { useEffect, useState } from 'react';
import { X, Sun, Moon, LayoutDashboard, LogOut, ChevronRight } from 'lucide-react';
import { useTheme } from '@/lib/theme-context';
import { useAuth } from '@/lib/auth-context';

export type NavFeaturePage = 'market' | 'platform' | 'account' | 'about';
export type NavPage = NavFeaturePage | 'sign-up' | 'sign-in';
interface Props { onHome: () => void; onLaunchDashboard: () => void; onOpenLogin: () => void; onOpenSignUp: () => void; onNavigatePage: (page: NavFeaturePage) => void; current?: NavPage | 'landing'; }

export default function Navbar({ onHome, onLaunchDashboard, onOpenLogin, onOpenSignUp, onNavigatePage, current }: Props) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, session, signOut, profile } = useAuth();
  const isSignedIn = Boolean(session);
  const displayName = profile?.username || profile?.first_name || (user?.email?.split('@')[0] ?? 'Trader');
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const go = (action: () => void) => { setOpen(false); action(); };
  const items: { label: string; id: NavPage; action: () => void }[] = [
    { label: 'Market', id: 'market', action: () => onNavigatePage('market') },
    { label: 'Platform', id: 'platform', action: () => onNavigatePage('platform') },
    { label: 'Account', id: 'account', action: () => onNavigatePage('account') },
    { label: 'About', id: 'about', action: () => onNavigatePage('about') },
    { label: 'Sign up', id: 'sign-up', action: onOpenSignUp },
    { label: 'Login', id: 'sign-in', action: onOpenLogin },
  ];
  return (
    <nav className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="px-4 sm:px-6"><div className="relative flex items-center justify-between h-16 sm:h-20">
        <button type="button" onClick={() => go(onHome)} className="flex items-center gap-2 min-w-0" aria-label="Coinmarket Cap home">
          <span className="flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#3861fb]" aria-hidden="true"><svg viewBox="0 0 24 24" className="h-[18px] w-[18px] sm:h-5 sm:w-5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5 9 11l3.2 3L19.5 6.5" /><path d="M15.8 6.5h3.7v3.7" /></svg></span>
          <span className="whitespace-nowrap text-[17px] sm:text-[19px] font-bold leading-none tracking-[-0.02em] text-ink">Coinmarket Cap</span>
        </button>
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <button type="button" onClick={toggleTheme} className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink-soft/80 hover:text-gold-300 hover:border-gold-500/40 transition-colors" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>{theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}</button>
          <button type="button" onClick={() => setOpen((v) => !v)} className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-border group" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-haspopup="menu">
            {open ? <X className="w-5 h-5 text-gold-300" /> : <><span className="block w-5 h-0.5 bg-gold-300" /><span className="block w-5 h-0.5 bg-gold-300" /><span className="block w-5 h-0.5 bg-gold-300" /></>}
          </button>
        </div>
        {open && <>
          <button type="button" aria-label="Close menu" className="fixed inset-0 top-16 sm:top-20 z-40 cursor-default bg-black/25" onClick={() => setOpen(false)} />
          <div role="menu" aria-label="Main menu" className="absolute right-0 top-[calc(100%+8px)] z-50 w-[min(340px,92vw)] overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-2xl">
            <div className="p-2">{items.map((item) => (
              <button key={item.label} type="button" role="menuitem" onClick={() => go(item.action)} className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-semibold transition-colors hover:bg-surface-3 ${current === item.id ? 'text-gold-300 bg-gold-500/10' : 'text-ink'}`}><span>{item.label}</span><ChevronRight className="h-4 w-4 opacity-60" /></button>
            ))}</div>
            {isSignedIn && <div className="border-t border-border p-2">
              <div className="px-4 py-2 text-sm text-ink-soft/70 truncate">{displayName}</div>
              <button type="button" onClick={() => go(onLaunchDashboard)} className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left font-semibold text-gold-300 hover:bg-surface-3"><LayoutDashboard className="h-4 w-4" />Dashboard</button>
              <button type="button" onClick={() => go(() => { void signOut(); })} className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left font-medium text-bear hover:bg-bear/10"><LogOut className="h-4 w-4" />Sign Out</button>
            </div>}
          </div>
        </>}
      </div></div>
    </nav>
  );
}
