import Navbar, { type NavFeaturePage, type NavPage } from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { ToastType } from '@/components/Toast';
export type FeaturePage = NavFeaturePage;
interface Props { page: NavPage; onBack: () => void; onNavigate: (page: FeaturePage) => void; onOpenLogin: () => void; onOpenSignUp: () => void; onLaunchDashboard: () => void; notify: (type: ToastType, message: string) => void; minimalFooter?: boolean; children: React.ReactNode; }
export default function PageShell({ page, onBack, onNavigate, onOpenLogin, onOpenSignUp, onLaunchDashboard, notify, minimalFooter = false, children }: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Navbar onHome={onBack} onLaunchDashboard={onLaunchDashboard} onOpenLogin={onOpenLogin} onOpenSignUp={onOpenSignUp} onNavigatePage={onNavigate} current={page} />
      <main className="flex-1">{children}</main>
      {minimalFooter ? (
        <footer className="border-t border-border px-4 py-5 text-center text-xs leading-relaxed text-ink-soft/55">
          © 2026 TESLA MAMBA ROBOT. Trading carries risk and profit is never guaranteed.
        </footer>
      ) : (
        <Footer notify={notify} onHome={onBack} onNavigate={onNavigate} onOpenLogin={onOpenLogin} onOpenSignUp={onOpenSignUp} />
      )}
    </div>
  );
}
