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
import DashboardShell from '@/components/dashboard/DashboardShell';
import { AuthProvider } from '@/lib/auth-context';
import { useAuth } from '@/lib/auth-context';
import { ToastContainer, useToasts } from '@/components/Toast';
import { FeaturePageView, AuthMediaPage } from '@/components/pages/FeaturePages';
import type { NavFeaturePage } from '@/components/Navbar';
import type { FeaturePage } from '@/components/pages/PageShell';

type View = 'landing' | 'dashboard' | 'sign-in' | 'sign-up' | FeaturePage;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const featurePages: FeaturePage[] = ['market', 'platform', 'account', 'about'];
const legacyFeaturePages: Record<string, FeaturePage> = { markets: 'market', platforms: 'platform', accounts: 'account' };

function viewFromPath(pathname: string): View {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const relativePath = basePath && normalizedPath.startsWith(basePath)
    ? normalizedPath.slice(basePath.length) || '/'
    : normalizedPath;
  if (relativePath === '/dashboard' || relativePath.startsWith('/dashboard/')) return 'dashboard';
  if (relativePath === '/sign-in' || relativePath.startsWith('/sign-in/')) return 'sign-in';
  if (relativePath === '/sign-up' || relativePath.startsWith('/sign-up/')) return 'sign-up';
  const slug = relativePath.replace(/^\/+/, '');
  if (legacyFeaturePages[slug]) return legacyFeaturePages[slug];
  const feature = slug as FeaturePage;
  return featurePages.includes(feature) ? feature : 'landing';
}

function pathForView(next: View) {
  if (next === 'dashboard') return `${basePath}/dashboard`;
  if (next === 'sign-in') return `${basePath}/sign-in`;
  if (next === 'sign-up') return `${basePath}/sign-up`;
  if (featurePages.includes(next as FeaturePage)) return `${basePath}/${next}`;
  return basePath || '/';
}

function AppContent() {
  const { toasts, addToast, closeToast } = useToasts();
  const { isLoaded, isSignedIn, user, profile, profileLoading, profileError, refreshProfile } = useAuth();
  const [view, setView] = useState<View>(() => viewFromPath(window.location.pathname));
  const [signedInPublicLanding, setSignedInPublicLanding] = useState(false);
  // Splash shows on every fresh landing load and every refresh (no once-per-session gate).
  const [showSplash, setShowSplash] = useState(() => viewFromPath(window.location.pathname) === 'landing');
  const finishSplash = () => setShowSplash(false);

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
  const navigateToPage = (page: NavFeaturePage) => navigate(page);

  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn && !signedInPublicLanding && (view === 'landing' || view === 'sign-in' || view === 'sign-up')) {
      setView('dashboard');
      window.history.replaceState({}, '', pathForView('dashboard'));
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
      <div className="text-center">
        <h2 className="text-xl font-bold text-ink">Preview only</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft/70">Sign-in setup needed before accounts and dashboard can open. Public pages are open for preview. No account is signed in and no fake account will be created.</p>
        <button type="button" onClick={() => navigate(view === 'sign-in' ? 'sign-up' : 'sign-in')} className="mt-5 rounded-full bg-[#e11d48] px-6 py-3 text-sm font-bold text-white">{view === 'sign-in' ? 'Sign up' : 'Login'}</button>
      </div>
    ) : view === 'sign-in' ? (
      <div className="flex justify-center"><SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} /></div>
    ) : (
      <div className="flex justify-center"><SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} /></div>
    );
    return <><AuthMediaPage kind={view} {...pageProps}>{authCard}</AuthMediaPage><ToastContainer toasts={toasts} onClose={closeToast} /><LiveChat /></>;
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
      {showSplash && <Splash onDone={finishSplash} />}
      <main><Landing onStart={launchDashboard} onNavigate={navigateToPage} /></main>
      <ToastContainer toasts={toasts} onClose={closeToast} />
      <LiveChat />
    </div>
  );
}

export default function App() {
  return <AuthProvider><AppContent /></AuthProvider>;
}