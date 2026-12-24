import { useEffect, useState } from 'react';
import { Download, Share, SquarePlus, X } from 'lucide-react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

const DISMISS_KEY = 'coinmarket-cap-install-dismissed-at';
const DISMISS_FOR_MS = 7 * 24 * 60 * 60 * 1000;

// Shared install-prompt state: the landing-page button and the banner must
// use the same captured beforeinstallprompt event (it can only be prompted once).
let deferredPrompt: BeforeInstallPromptEvent | null = null;
let appInstalled = false;
let listenersReady = false;
const subscribers = new Set<() => void>();

function notifySubscribers() {
  subscribers.forEach((notify) => notify());
}

function ensureInstallListeners() {
  if (listenersReady || typeof window === 'undefined') return;
  listenersReady = true;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    notifySubscribers();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    appInstalled = true;
    try { window.localStorage.removeItem(DISMISS_KEY); } catch { /* storage unavailable */ }
    notifySubscribers();
  });
}

function useInstallPrompt() {
  const [, setVersion] = useState(0);
  useEffect(() => {
    ensureInstallListeners();
    const notify = () => setVersion((v) => v + 1);
    subscribers.add(notify);
    return () => { subscribers.delete(notify); };
  }, []);
  return deferredPrompt;
}

async function promptInstall(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  if (!deferredPrompt) return 'unavailable';
  const event = deferredPrompt;
  deferredPrompt = null;
  notifySubscribers();
  await event.prompt();
  const choice = await event.userChoice;
  if (choice.outcome === 'dismissed') {
    try { window.localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* storage unavailable */ }
  }
  return choice.outcome;
}

function isStandalone() {
  return appInstalled
    || window.matchMedia('(display-mode: standalone)').matches
    || (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function isIos() {
  const ua = window.navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua)
    || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
}

function isIosSafari() {
  const ua = window.navigator.userAgent;
  const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  return isIos() && safari;
}

function wasRecentlyDismissed() {
  try {
    const dismissedAt = Number(window.localStorage.getItem(DISMISS_KEY));
    return Number.isFinite(dismissedAt) && Date.now() - dismissedAt < DISMISS_FOR_MS;
  } catch {
    return false;
  }
}

function InstallFallbackHelp({ className = '' }: { className?: string }) {
  if (isIos()) {
    return (
      <p className={className} role="status">
        On iPhone in Safari, tap <Share aria-hidden="true" className="mx-0.5 inline h-4 w-4 align-text-bottom" /> Share,
        then <SquarePlus aria-hidden="true" className="mx-0.5 inline h-4 w-4 align-text-bottom" /> Add to Home Screen.
      </p>
    );
  }
  return (
    <p className={className} role="status">
      Open your browser menu (⋮) and tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
    </p>
  );
}

/** Red Install app button for the landing page hero/navbar. */
export function InstallAppButton({ className = '' }: { className?: string }) {
  const installEvent = useInstallPrompt();
  const [showHelp, setShowHelp] = useState(false);
  const [hidden, setHidden] = useState(() => isStandalone());

  useEffect(() => {
    if (appInstalled) setHidden(true);
  }, [installEvent]);

  if (hidden) return null;

  const onClick = async () => {
    const result = await promptInstall();
    if (result === 'unavailable') {
      setShowHelp(true);
    } else {
      setShowHelp(false);
      if (result === 'accepted') setHidden(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void onClick()}
        aria-label="Install Coinmarket Cap app"
        className={className || 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-base font-bold text-white shadow-lg hover:bg-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'}
      >
        <Download aria-hidden="true" className="h-5 w-5" />
        Install app
      </button>
      {showHelp && (
        <InstallFallbackHelp className="mt-3 max-w-[760px] rounded-xl bg-black/55 px-4 py-3 text-left text-sm leading-6 text-white" />
      )}
    </>
  );
}

export default function InstallAppPrompt() {
  const installEvent = useInstallPrompt();
  const [dismissed, setDismissed] = useState(() => wasRecentlyDismissed());
  const showIosHelp = !installEvent && isIosSafari();
  const visible = !dismissed && !isStandalone() && Boolean(installEvent || showIosHelp);

  if (!visible) return null;

  const dismiss = () => {
    setDismissed(true);
    try { window.localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* storage unavailable */ }
  };

  return (
    <aside
      aria-label="Install Coinmarket Cap app"
      className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-md rounded-2xl border border-white/15 bg-[#0d1424]/95 p-4 text-white shadow-2xl backdrop-blur sm:inset-x-auto sm:right-5 sm:bottom-5 sm:mx-0 sm:w-[380px]"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-start gap-3">
        <img src="/icon-192.png?v=t-logo" alt="" className="h-12 w-12 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-black">Install Coinmarket Cap</h2>
          {showIosHelp ? (
            <p className="mt-1 text-sm leading-5 text-white/70">
              Tap <Share aria-hidden="true" className="mx-0.5 inline h-4 w-4 align-text-bottom" /> Share,
              then <SquarePlus aria-hidden="true" className="mx-0.5 inline h-4 w-4 align-text-bottom" /> Add to Home Screen.
              Dashboard and Admin Panel shortcuts are included.
            </p>
          ) : (
            <p className="mt-1 text-sm leading-5 text-white/70">
              Add the app to your home screen. Dashboard and Admin Panel shortcuts are included.
            </p>
          )}
          {installEvent && (
            <button
              type="button"
              onClick={() => void promptInstall()}
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Install app
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss install app message"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white/70 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </aside>
  );
}
