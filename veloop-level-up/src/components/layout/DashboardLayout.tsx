import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import ToastNotification from '../common/ToastNotification';
import LevelUpModal from '../dashboard/LevelUpModal';
import HelpModal from '../common/HelpModal';
import RewardDetailModal from '../rewards/RewardDetailModal';
import RedemptionConfirmModal from '../rewards/RedemptionConfirmModal';
import ProfileSetupModal from '../profile/ProfileSetupModal';
import LoginWelcomeOverlay from '../dashboard/LoginWelcomeOverlay';
import { navigationSections, demoNotifications } from '../../data/navigationData';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    return typeof window !== 'undefined' && window.innerWidth >= 768 && window.innerWidth < 1200;
  });
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [showWelcomeIntro, setShowWelcomeIntro] = useState<boolean>(false);

  const handleDismissWelcome = () => {
    setShowWelcomeIntro(false);
  };

  useEffect(() => {
    const handleReplay = () => setShowWelcomeIntro(true);
    window.addEventListener('veloop_replay_welcome', handleReplay);
    return () => window.removeEventListener('veloop_replay_welcome', handleReplay);
  }, []);

  // Auto-close mobile drawer if viewport is expanded to desktop/tablet
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="veloop-dashboard-root">
      {/* Premium Cinematic Login Welcome Intro Video Animation */}
      {showWelcomeIntro && <LoginWelcomeOverlay onComplete={handleDismissWelcome} />}
      {/* Mobile Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Persistent / Responsive Sidebar */}
      <Sidebar
        sections={navigationSections}
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content Area */}
      <div
        className={`veloop-main-wrapper ${
          sidebarCollapsed ? 'sidebar-collapsed-padding' : 'sidebar-normal-padding'
        }`}
      >
        <TopNavbar
          notifications={demoNotifications}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          onOpenHelp={() => setHelpModalOpen(true)}
        />

        <main className="veloop-main-content px-2 px-sm-3 px-md-4 py-3 py-md-4">
          <div className="container-fluid p-0">{children}</div>
        </main>
      </div>

      {/* Global Modals & Notifications */}
      <ToastNotification />
      <LevelUpModal />
      <RewardDetailModal />
      <RedemptionConfirmModal />
      <ProfileSetupModal />
      <HelpModal isOpen={helpModalOpen} onClose={() => setHelpModalOpen(false)} />
    </div>
  );
};

export default DashboardLayout;
