import { useState, useEffect } from 'react';
import { SignIn, SignUp } from '@clerk/react';
import { isPreviewMode } from '@/lib/preview';
import RegistrationDetailsPage from '@/components/auth/RegistrationDetailsPage';
import Navbar from '@/components/Navbar';
import Landing from '@/components/Landing';
import Splash from '@/components/Splash';
import TrustBar from '@/components/TrustBar';
import ForexRates from '@/components/ForexRates';
import Statistics from '@/components/Statistics';
import VisualSections from '@/components/VisualSections';
import Features from '@/components/Features';
import Accounts from '@/components/Accounts';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import LiveChat from '@/components/LiveChat';
import InstallAppPrompt from '@/components/InstallAppPrompt';
import DashboardShell from '@/components/dashboard/DashboardShell';
import SuperAdminPage from '@/components/admin/SuperAdminPage';
import { AuthProvider } from '@/lib/auth-context';
import { useAuth } from '@/lib/auth-context';
import { ToastContainer, useToasts } from '@/components/Toast';
import { FeaturePageView, AuthPage } from '@/components/pages/FeaturePages';
import AuthPreviewForm from '@/components/auth/AuthPreviewForm';
import type { NavFeaturePage } from '@/components/Navbar';
import type { FeaturePage } from '@/components/pages/PageShell';

type View = 'landing' | 'dashboard' | 'admin' | 'sign-in' | 'sign-up' | FeaturePage;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const featurePages: FeaturePage[] = ['market', 'platform', 'account', 'about'];
const legacyFeaturePages: Record<string, FeaturePage> = { markets: 'market', platforms: 'platform', accounts: 'account' };

const isAdminHostname = () => window.location.hostname.toLowerCase().startsWith('admin.');

function viewFromPath(pathname: string): View {
  if (isAdminHostname() && !pathname.startsWith('/sign-in') && !pathname.startsWith('/sign-up')) return 'admin';
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const relativePath = basePath && normalizedPath.startsWith(basePath)
    ? normalizedPath.slice(basePath.length) || '/'
    : normalizedPath;
  if (relativePath === '/admin' || relativePath.startsWith('/admin/')) return 'admin';
  if (relativePath === '/dashboard' || relativePath.startsWith('/dashboard/')) return 'dashboard';
  if (relativePath === '/sign-in' || relativePath.startsWith('/sign-in/')) return 'sign-in';
  if (relativePath === '/sign-up' || relativePath.startsWith('/sign-up/')) return 'sign-up';
  const slug = relativePath.replace(/^\/+/, '');
  if (legacyFeaturePages[slug]) return legacyFeaturePages[slug];
  const feature = slug as FeaturePage;
  return featurePages.includes(feature) ? feature : 'landing';
}

function pathForView(next: View) {
  if (next === 'admin') return isAdminHostname() ? '/' : `${basePath}/admin`;
  if (next === 'dashboard') return `${basePath}/dashboard`;
  if (next === 'sign-in') return `${basePath}/sign-in`;
  if (next === 'sign-up') return `${basePath}/sign-up`;
  if (featurePages.includes(next as FeaturePage)) return `${basePath}/${next}`;
  return basePath || '/';
}

function AppRoutes() {
  const { toasts, addToast, closeToast } = useToasts();
  const { isLoaded, isSignedIn, user, profile, profileError, refreshProfile, signOut } = useAuth();
  const [view, setView] = useState<View>(() => viewFromPath(window.location.pathname));
  const [signedInPublicLanding, setSignedInPublicLanding] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setSignedInPublicLanding(false);
      setView(viewFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (next: View) => {
    setSignedInPublicLanding(next === 'landing');
    setView(next);
    window.history.pushState({}, '', pathForView(next));
  };
  const launchDashboard = () => navigate(isSignedIn ? 'dashboard' : 'sign-in');
  // Trade now / Start Trading: signed-out visitors create an account first.
  const startTrading = () => navigate(isSignedIn ? 'dashboard' : 'sign-up');
  const navigateToPage = (page: NavFeaturePage) => navigate(page);

  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn && !signedInPublicLanding && (view === 'landing' || view === 'sign-in' || view === 'sign-up')) {
      const intendedAdmin = sessionStorage.getItem('tesla-intended-admin') === '1' || isAdminHostname();
      if (intendedAdmin) sessionStorage.removeItem('tesla-intended-admin');
      const target = intendedAdmin ? 'admin' : 'dashboard';
      setView(target);
      window.history.replaceState({}, '', pathForView(target));
    }
    if (!isSignedIn && view === 'dashboard') {
      setView('landing');
      window.history.replaceState({}, '', pathForView('landing'));
    }
  }, [isLoaded, isSignedIn, signedInPublicLanding, view]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  if (!isLoaded) {
    return <div className="flex min-h-screen items-center justify-center bg-surface text-muted-foreground">Loading secure session…</div>;
  }

  const pageProps = {
    onBack: () => navigate('landing'),
    onNavigate: (p: FeaturePage) => navigate(p),
    onOpenLogin: () => navigate('sign-in'),
    onOpenSignUp: () => navigate('sign-up'),
    onLaunchDashboard: launchDashboard,
    notify: addToast,
  };

  if (view === 'sign-in' || view === 'sign-up') {
    const authCard = isPreviewMode ? (
      <AuthPreviewForm kind={view} onSwitch={() => navigate(view === 'sign-in' ? 'sign-up' : 'sign-in')} />
    ) : view === 'sign-in' ? (
      <div className="flex justify-center"><SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} /></div>
    ) : (
      <div className="flex justify-center"><SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} /></div>
    );
    return <><AuthPage kind={view} {...pageProps}>{authCard}</AuthPage><ToastContainer toasts={toasts} onClose={closeToast} /></>;
  }
  if (isPreviewMode && view === 'dashboard') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-10">
        <div className="max-w-md rounded-2xl border border-border bg-surface-2 p-7 text-center">
          <h1 className="text-xl font-bold text-ink">Preview only</h1>
          <p className="mt-2 text-sm text-ink-soft/60">Sign-in setup needed before accounts and dashboard can open. Public pages are open for preview. No account is signed in.</p>
          <button type="button" onClick={() => navigate('landing')} className="mt-5 rounded-lg bg-gold-300 px-4 py-2 text-sm font-bold text-navy-950">Back to home</button>
        </div>
      </div>
    );
  }
  if (view === 'admin') {
    const adminGate = (title: string, message: string, action?: { label: string; onClick: () => void }) => (
      <div className="dark flex min-h-screen items-center justify-center bg-[#070b14] px-4 py-10 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0d1424] p-7 text-center shadow-2xl">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 text-3xl font-black italic">T</div>
          <p className="text-xs font-bold tracking-[0.08em] text-red-300">Coinmarket Cap</p>
          <h1 className="mt-2 text-2xl font-black">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-white/60">{message}</p>
          {action && <button type="button" onClick={action.onClick} className="mt-5 w-full rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white hover:bg-red-500">{action.label}</button>}
          <button type="button" onClick={() => navigate('landing')} className="mt-3 w-full rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-white/80 hover:bg-white/5">Back to main website</button>
        </div>
      </div>
    );
    if (isPreviewMode) return adminGate('Super Admin preview', 'Sign-in setup is needed before the connected Super Admin can open. No account is signed in.');
    if (!isSignedIn) return adminGate('Super Admin login', 'Sign in with the Coinmarket Cap admin account to open the connected Super Admin.', {
      label: 'Login to Super Admin',
      onClick: () => { sessionStorage.setItem('tesla-intended-admin', '1'); navigate('sign-in'); },
    });
    if (profileError && !profile.id) return adminGate('Account unavailable', profileError, { label: 'Try again', onClick: () => void refreshProfile() });
    if (!profile.id) return adminGate('Loading Super Admin', 'Loading your secure Coinmarket Cap profile…');
    if (!profile.is_admin) return adminGate('Access denied', 'This Coinmarket Cap account is not an admin. Super Admin is for the company admin account only.', {
      label: 'Open my dashboard', onClick: () => navigate('dashboard'),
    });
    return (
      <>
        <SuperAdminPage
          notify={addToast}
          onExit={() => navigate('landing')}
          onSignOut={() => { void signOut().then(() => navigate('landing')); }}
        />
        <ToastContainer toasts={toasts} onClose={closeToast} />
      </>
    );
  }
  if (view === 'dashboard') {
    // Signed-out direct visits are redirected to the public landing page by
    // the effect above; do not flash the landing page/splash meanwhile.
    if (!isSignedIn) {
      return <div className="flex min-h-screen items-center justify-center bg-surface text-muted-foreground">Loading secure session…</div>;
    }
    if (profileError && !profile.id) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-10">
          <div className="max-w-md rounded-2xl border border-border bg-surface-2 p-7 text-center">
            <h1 className="text-xl font-bold text-ink">Your account is temporarily unavailable</h1>
            <p className="mt-2 text-sm text-ink-soft/60">{profileError}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => void refreshProfile()} className="rounded-lg bg-gold-300 px-4 py-2 text-sm font-bold text-navy-950">Try again</button>
              <button type="button" onClick={() => navigate('landing')} className="rounded-lg border border-border px-4 py-2 text-sm font-bold text-ink">Back to home</button>
            </div>
          </div>
        </div>
      );
    }
    if (!profile.id) {
      return <div className="flex min-h-screen items-center justify-center bg-surface text-muted-foreground">Loading your secure profile…</div>;
    }
    const needsRegistrationDetails = Boolean(profile.id && user.id && !profile.is_admin && !profile.country);
    if (needsRegistrationDetails) return <RegistrationDetailsPage />;
    return (
      <>
        <DashboardShell onExit={() => navigate('landing')} notify={addToast} />
        <ToastContainer toasts={toasts} onClose={closeToast} />
      </>
    );
  }
  if (featurePages.includes(view as FeaturePage)) return <><FeaturePageView page={view as FeaturePage} {...pageProps} /><ToastContainer toasts={toasts} onClose={closeToast} /><LiveChat /></>;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar
        onHome={() => navigate('landing')}
        current="landing"
        onLaunchDashboard={launchDashboard}
        onOpenLogin={() => navigate('sign-in')}
        onOpenSignUp={() => navigate('sign-up')}
        onNavigatePage={navigateToPage}
      />
      <main><Landing onStart={startTrading} onNavigate={navigateToPage} /></main>
      <ToastContainer toasts={toasts} onClose={closeToast} />
      <LiveChat />
    </div>
  );
}

// Splash gate lives ABOVE the routes so it plays first on every fresh app
// open / landing refresh — including installed-app opens (start_url "/",
// Dashboard/Admin shortcuts) and signed-in visits that redirect straight to
// the dashboard. The destination loads underneath; Skip or the end of the
// sequence reveals it. Internal navigation never replays it (no loop).
const splashViews: View[] = ['landing', 'dashboard', 'admin'];
const splashEligible = () => splashViews.includes(viewFromPath(window.location.pathname));

function AppContent() {
  const [splashRun, setSplashRun] = useState(() => (splashEligible() ? 1 : 0));

  useEffect(() => {
    // Reopening the installed app can restore the page from the back/forward
    // cache instead of reloading it; replay the splash for that open too.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted && splashEligible()) setSplashRun((run) => run + 1);
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  return (
    <>
      <AppRoutes />
      {splashRun > 0 && <Splash key={splashRun} onDone={() => setSplashRun(0)} />}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <InstallAppPrompt />
    </AuthProvider>
  );
}