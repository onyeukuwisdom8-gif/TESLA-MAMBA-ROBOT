import Navbar, { type NavFeaturePage, type NavPage } from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { ToastType } from '@/components/Toast';
export type FeaturePage = NavFeaturePage;
interface Props { page: NavPage; onBack: () => void; onNavigate: (page: FeaturePage) => void; onOpenLogin: () => void; onOpenSignUp: () => void; onLaunchDashboard: () => void; notify: (type: ToastType, message: string) => void; children: React.ReactNode; }
export default function PageShell({ page, onBack, onNavigate, onOpenLogin, onOpenSignUp, onLaunchDashboard, notify, children }: Props) {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <Navbar onHome={onBack} onLaunchDashboard={onLaunchDashboard} onOpenLogin={onOpenLogin} onOpenSignUp={onOpenSignUp} onNavigatePage={onNavigate} current={page} />
      <main>{children}</main>
      <Footer notify={notify} onHome={onBack} onNavigate={onNavigate} onOpenLogin={onOpenLogin} onOpenSignUp={onOpenSignUp} />
    </div>
  );
}
