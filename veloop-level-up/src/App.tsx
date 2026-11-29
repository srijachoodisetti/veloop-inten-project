import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { XPProvider } from './context/XPContext';
import { NotificationProvider } from './context/NotificationContext';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';

import PublicDashboardPage from './pages/PublicDashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';

import AppOpeningAnimation from './components/common/AppOpeningAnimation';

import DashboardPage from './pages/DashboardPage';
import LevelProgressPage from './pages/LevelProgressPage';
import PlayEarnPage from './pages/PlayEarnPage';
import EarnMorePage from './pages/EarnMorePage';
import ActivityPage from './pages/ActivityPage';
import RewardsPage from './pages/RewardsPage';
import SettingsPage from './pages/SettingsPage';
import MessagesPage from './pages/MessagesPage';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <XPProvider>
            {/* Animation 1: Plays whenever the app opens */}
            <AppOpeningAnimation />
            <BrowserRouter>
            <Routes>
            {/* 1. First Basic Dashboard (Public Overview) */}
            <Route path="/" element={<PublicDashboardPage />} />

            {/* 2. Login & Authentication Pages */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* 3. Main Authenticated Dashboard (After Login) */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Routes>
                      <Route path="/Lvl-Dashboard" element={<DashboardPage />} />
                      <Route path="/level-progress" element={<LevelProgressPage />} />
                      <Route path="/play-earn" element={<PlayEarnPage />} />
                      <Route path="/earn-more" element={<EarnMorePage />} />
                      <Route path="/activity" element={<ActivityPage />} />
                      <Route path="/rewards" element={<RewardsPage />} />
                      <Route path="/settings" element={<SettingsPage />} />
                      <Route path="/messages" element={<MessagesPage />} />
                      <Route path="/notifications" element={<Navigate to="/messages" replace />} />
                      {/* Protected Fallback */}
                      <Route path="*" element={<Navigate to="/Lvl-Dashboard" replace />} />
                    </Routes>
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
        </XPProvider>
      </NotificationProvider>
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
