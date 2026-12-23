import AdminPanel, { type AdminView } from './AdminPanel';
import AdminErrorBoundary from './AdminErrorBoundary';
import AdminPasswordGate from './AdminPasswordGate';
import type { ToastType } from '@/components/Toast';

const TAB_TO_VIEW: Record<string, AdminView> = {
  overview: 'overview',
  users: 'customers',
  customers: 'customers',
  transactions: 'transactions',
  deposits: 'deposit_requests',
  'deposit-accounts': 'deposits',
  withdrawals: 'withdrawals',
  'client-codes': 'client-codes',
  mamba: 'mamba',
  'mamba-robot': 'mamba',
  markets: 'markets',
  support: 'messages',
  messages: 'messages',
  notifications: 'notifications',
  'feature-controls': 'settings',
  settings: 'settings',
  'audit-log': 'activity',
  activity: 'activity',
  'crypto-wallets': 'crypto',
  portfolios: 'portfolio',
  operations: 'operations',
  'live-chart': 'live-chart',
  reports: 'reports',
};

const VIEW_TO_TAB: Partial<Record<AdminView, string>> = {
  overview: 'overview',
  customers: 'users',
  transactions: 'transactions',
  deposit_requests: 'deposits',
  withdrawals: 'withdrawals',
  'client-codes': 'client-codes',
  mamba: 'mamba-robot',
  markets: 'markets',
  messages: 'support',
  notifications: 'notifications',
  settings: 'feature-controls',
  activity: 'audit-log',
  deposits: 'deposit-accounts',
  crypto: 'crypto-wallets',
  portfolio: 'portfolios',
  operations: 'operations',
  'live-chart': 'live-chart',
  reports: 'reports',
};

interface Props {
  notify: (type: ToastType, message: string) => void;
  onExit: () => void;
  onSignOut: () => void;
}

export default function SuperAdminPage({ notify, onExit, onSignOut }: Props) {
  const params = new URLSearchParams(window.location.search);
  const initialView = TAB_TO_VIEW[(params.get('tab') || 'overview').toLowerCase()] ?? 'overview';

  const handleViewChange = (view: AdminView) => {
    const tab = VIEW_TO_TAB[view] ?? view;
    const url = new URL(window.location.href);
    url.searchParams.set('tab', tab);
    window.history.replaceState({}, '', url);
  };

  return (
    <AdminErrorBoundary>
      <AdminPasswordGate notify={notify}>
      <AdminPanel
        notify={notify}
        variant="super"
        initialView={initialView}
        onViewChange={handleViewChange}
        onExit={onExit}
        onSignOut={onSignOut}
      />
      </AdminPasswordGate>
    </AdminErrorBoundary>
  );
}
