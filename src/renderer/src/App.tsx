/**
 * Root component. Wires the app in two layers:
 * - <AppProvider>: in-memory state (dummy data), shared by every screen.
 * - <Routes>: all 20 artboards, matching the navigation map in the handover.
 * Unauthenticated users always land on /login; mid-onboarding users on /onboarding.
 */
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider, useApp } from './store/AppStore'
import { useAppCommands } from './hooks/useAppCommands'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

import { LoginScreen } from './screens/auth/LoginScreen'
import { SignupScreen } from './screens/auth/SignupScreen'
import { ForgotPasswordScreen } from './screens/auth/ForgotPasswordScreen'
import { OnboardingScreen } from './screens/onboarding/OnboardingScreen'

import { AppShell } from './components/layout/AppShell'
import { HomeScreen } from './screens/home/HomeScreen'
import { DictationOverlay } from './screens/dictation/DictationOverlay'
import { HistoryScreen } from './screens/history/HistoryScreen'
import { AppsScreen } from './screens/apps/AppsScreen'

import { SnippetsScreen } from './screens/snippets/SnippetsScreen'

import { SettingsLayout } from './screens/settings/SettingsLayout'
import { AudioSettingsScreen } from './screens/settings/AudioSettingsScreen'
import { ShortcutsSettingsScreen } from './screens/settings/ShortcutsSettingsScreen'
import { PrivacySettingsScreen } from './screens/settings/PrivacySettingsScreen'
import { AccountSettingsScreen } from './screens/settings/AccountSettingsScreen'

import { BillingScreen } from './screens/billing/BillingScreen'
import { CheckoutScreen } from './screens/billing/CheckoutScreen'

/** Redirects anonymous users to /login and partial sign-ups to /onboarding. */
function Guard({ children }: { children: React.ReactNode }) {
  const { state } = useApp()
  const { pathname } = useLocation()
  if (!state.authenticated) return <Navigate to="/login" replace />
  if (!state.onboarded && !pathname.startsWith('/onboarding')) return <Navigate to="/onboarding" replace />
  return <>{children}</>
}

function MainRoutes() {
  const { state } = useApp()
  useAppCommands()
  useKeyboardShortcuts()
  return (
    <Routes>
      <Route path="/login" element={state.authenticated ? <Navigate to="/home" /> : <LoginScreen />} />
      <Route path="/signup" element={state.authenticated ? <Navigate to="/onboarding" /> : <SignupScreen />} />
      <Route
        path="/forgot-password"
        element={state.authenticated ? <Navigate to="/home" /> : <ForgotPasswordScreen />}
      />

      <Route path="/onboarding" element={<Guard><OnboardingScreen /></Guard>} />
      <Route path="/onboarding/:step" element={<Guard><OnboardingScreen /></Guard>} />

      <Route element={<Guard><AppShell><ScreenOutlet /></AppShell></Guard>}>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/history" element={<HistoryScreen />} />
        <Route path="/apps" element={<AppsScreen />} />

        <Route path="/snippets" element={<SnippetsScreen />} />

        <Route path="/settings" element={<SettingsLayout />}>
          <Route index element={<Navigate to="account" replace />} />
          <Route path="audio" element={<AudioSettingsScreen />} />
          <Route path="shortcuts" element={<ShortcutsSettingsScreen />} />
          <Route path="privacy" element={<PrivacySettingsScreen />} />
          <Route path="integrations" element={<Navigate to="/apps" replace />} />
          <Route path="account" element={<AccountSettingsScreen />} />
        </Route>

        <Route path="/billing" element={<BillingScreen />} />
        <Route path="/billing/checkout" element={<CheckoutScreen />} />
      </Route>

      <Route path="*" element={<Navigate to={state.authenticated ? '/home' : '/login'} replace />} />
    </Routes>
  )
}

/** The outer route above wraps every authenticated screen with <AppShell>. */
import { Outlet } from 'react-router-dom'
function ScreenOutlet() {
  return <Outlet />
}

/**
 * The floating drawer window loads #/overlay. Render it outside MainRoutes so the
 * drawer does not register the app hooks (menu commands, ⌘K, the ⌘⌥ chord) or the shell.
 */
function AppRoutes() {
  const { pathname } = useLocation()
  if (pathname === '/overlay') return <DictationOverlay />
  return <MainRoutes />
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
