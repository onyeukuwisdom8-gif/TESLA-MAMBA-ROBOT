import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/react';
import { publishableKeyFromHost } from '@clerk/react/internal';
import { shadcn } from '@clerk/themes';
import App from './App.tsx';
import { ThemeProvider, useTheme } from '@/lib/theme-context';
import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import { isPreviewMode } from '@/lib/preview';

const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: true,
    },
  },
});

const app = (<QueryClientProvider client={queryClient}><App /></QueryClientProvider>);

function ThemedClerk({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={{
        theme: shadcn,
        variables: {
          colorPrimary: '#c89b3c',
          colorForeground: dark ? '#f8fafc' : '#1d2430',
          colorMutedForeground: dark ? '#94a3b8' : '#6b7280',
          colorBackground: dark ? '#0d1320' : '#ffffff',
          colorInput: dark ? '#111827' : '#ffffff',
          colorInputForeground: dark ? '#f8fafc' : '#1d2430',
          colorNeutral: dark ? '#334155' : '#d9dde5',
          colorDanger: '#b42318',
          borderRadius: '0.75rem',
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
        },
        elements: {
          cardBox: dark ? 'bg-[#0d1320] rounded-2xl shadow-xl border border-slate-700' : 'bg-white rounded-2xl shadow-xl border border-slate-200',
          formButtonPrimary: 'bg-[#c89b3c] hover:bg-[#b58a32] text-slate-950 rounded-full',
          socialButtonsBlockButton: 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 rounded-full',
          socialButtonsBlockButtonText: 'text-slate-800 font-medium',
          formFieldInput: 'rounded-full',
          footerActionLink: 'text-[#9b7628] hover:text-[#755a1e]',
        },
      }}
      localization={{
        signIn: {
          start: {
            title: 'Welcome back to TESLA MAMBA ROBOT',
            subtitle: 'Sign in to access your secure account',
          },
        },
        signUp: {
          start: {
            title: 'Create your TESLA MAMBA ROBOT account',
            subtitle: 'Start your secure trading journey',
          },
        },
      }}
      signInUrl={`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sign-in`}
      signUpUrl={`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sign-up`}
    >
      {children}
    </ClerkProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>{isPreviewMode ? app : <ThemedClerk>{app}</ThemedClerk>}</ThemeProvider>
  </StrictMode>
);
