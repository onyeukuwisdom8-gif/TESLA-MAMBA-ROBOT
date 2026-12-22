import type { ToastType } from '@/components/Toast';
import type { NavFeaturePage } from '@/components/Navbar';
interface Props { notify?: (type: ToastType, message: string) => void; onHome?: () => void; onNavigate?: (page: NavFeaturePage) => void; onOpenLogin?: () => void; onOpenSignUp?: () => void; }
export default function Footer({ notify, onHome, onNavigate, onOpenLogin, onOpenSignUp }: Props) {
  const links: { label: string; action?: () => void }[] = [
    { label: 'Market', action: () => onNavigate?.('market') },
    { label: 'Platform', action: () => onNavigate?.('platform') },
    { label: 'Account', action: () => onNavigate?.('account') },
    { label: 'About', action: () => onNavigate?.('about') },
    { label: 'Sign up', action: onOpenSignUp },
    { label: 'Login', action: onOpenLogin },
  ];
  return (
    <footer className="bg-surface-2 border-t border-border pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <button type="button" onClick={onHome} className="flex items-center gap-2" aria-label="CoinMarketCap home">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3861fb]"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5 9 11l3.2 3L19.5 6.5" /><path d="M15.8 6.5h3.7v3.7" /></svg></span>
              <span className="text-lg font-bold text-ink">CoinMarketCap</span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft/60">TESLA MAMBA ROBOT trades for anyone, anytime, while you sleep. Trading carries risk and profit is never guaranteed.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {links.map((link) => <button key={link.label} type="button" onClick={() => link.action ? link.action() : notify?.('info', `${link.label} page`)} className="rounded-xl border border-border bg-surface px-4 py-3 text-left text-sm font-semibold text-ink hover:text-gold-300">{link.label}</button>)}
          </nav>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-xs text-ink-soft/50">© 2026 TESLA MAMBA ROBOT. Risk warning: Forex, crypto and CFD trading can lose money. Never trade money you cannot afford to lose.</div>
      </div>
    </footer>
  );
}
