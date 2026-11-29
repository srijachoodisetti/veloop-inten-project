import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Bell,
  Coins,
  ShieldCheck,
  ChevronDown,
  UserRound,
  CircleCheck,
  PanelLeftClose,
  PanelLeftOpen,
  CircleHelp,
  Zap,
  Settings,
  LogOut,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react';
import type { NotificationItem } from '../../types/navigation';
import { useXP } from '../../hooks/useXP';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import Badge from '../common/Badge';

interface TopNavbarProps {
  notifications?: NotificationItem[];
  onOpenMobileSidebar: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenHelp: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onOpenMobileSidebar,
  collapsed,
  onToggleCollapse,
  onOpenHelp,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { xp, level, veBalance, customerProfile, openProfileModal } = useXP();
  const { signOut } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { theme, toggleTheme } = useTheme();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  let pageTitle = 'Dashboard Overview';
  if (location.pathname.includes('level-progress')) pageTitle = 'Level Progress & Roadmap';
  else if (location.pathname.includes('play-earn')) pageTitle = 'Play & Earn: Quick Tap';
  else if (location.pathname.includes('earn-more')) pageTitle = 'Earn More XP';
  else if (location.pathname.includes('activity')) pageTitle = 'XP Activity Ledger';
  else if (location.pathname.includes('rewards')) pageTitle = 'Simulated Rewards Catalog';
  else if (location.pathname.includes('settings')) pageTitle = 'Settings & Preferences';
  else if (location.pathname.includes('messages')) pageTitle = 'Notification Message Center';

  return (
    <header className="veloop-topbar d-flex align-items-center justify-content-between px-2 px-sm-3 px-lg-4">
      {/* Left Section: Mobile Menu, Sidebar Toggle, Breadcrumb */}
      <div className="d-flex align-items-center gap-2 gap-sm-3 min-w-0">
        {/* Mobile menu button */}
        <button
          type="button"
          className="btn btn-icon-only text-secondary d-lg-none flex-shrink-0"
          onClick={onOpenMobileSidebar}
          aria-label="Open Navigation Menu"
        >
          <Menu size={20} />
        </button>

        {/* Desktop Sidebar collapse toggle */}
        <button
          type="button"
          className="btn btn-icon-only text-secondary d-none d-lg-flex flex-shrink-0"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          aria-label="Toggle Sidebar"
        >
          {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
        </button>

        {/* Breadcrumb / Title */}
        <div className="page-breadcrumb d-flex align-items-center gap-2 min-w-0">
          <span className="text-secondary small d-none d-md-inline flex-shrink-0">VELOOP</span>
          <span className="text-secondary small d-none d-md-inline flex-shrink-0">/</span>
          <h1 className="h6 mb-0 text-white fw-bold tracking-tight text-truncate" title={pageTitle}>
            {pageTitle}
          </h1>
          <span className="badge-env-indicator d-none d-xl-inline-flex flex-shrink-0">
            <span className="dot" />
            Live Preview
          </span>
        </div>
      </div>

      {/* Right Section: Quick Stats, Help, Notifications, User Menu */}
      <div className="d-flex align-items-center gap-1 gap-sm-2 gap-md-3 flex-shrink-0">
        {/* Points & VEs Pill (Desktop) */}
        <div className="points-pill d-none d-md-flex align-items-center gap-2 px-3 py-1 rounded-pill">
          <Zap size={16} className="text-gold" />
          <div className="d-flex align-items-baseline gap-1">
            <span className="fw-bold text-white small">{xp.toLocaleString()}</span>
            <span className="text-secondary text-uppercase" style={{ fontSize: '0.68rem' }}>
              XP
            </span>
          </div>
          <span className="vr bg-secondary" style={{ height: '14px' }} />
          <Coins size={14} className="text-info" />
          <div className="d-flex align-items-baseline gap-1">
            <span className="fw-bold text-white small">{veBalance.toLocaleString()}</span>
            <span className="text-secondary text-uppercase" style={{ fontSize: '0.68rem' }}>
              VEs
            </span>
          </div>
          <Badge variant="gold" size="sm">
            Lvl {level}
          </Badge>
        </div>

        {/* Compact points badge for small tablet/mobile screens */}
        <div className="points-pill d-none d-sm-flex d-md-none align-items-center gap-1 px-2 py-1 rounded-pill">
          <Zap size={14} className="text-gold" />
          <span className="fw-bold text-white small" style={{ fontSize: '0.78rem' }}>{xp.toLocaleString()}</span>
        </div>

        {/* Dark / Light Mode Toggle */}
        <button
          type="button"
          className="btn btn-icon-only text-secondary flex-shrink-0"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? (
            <Sun size={18} className="text-warning transition-all" />
          ) : (
            <Moon size={18} className="text-primary transition-all" />
          )}
        </button>

        {/* Help Button */}
        <button
          type="button"
          className="btn btn-icon-only text-secondary flex-shrink-0"
          onClick={onOpenHelp}
          title="VELOOP System & Compliance Guide"
          aria-label="Help Guide"
        >
          <CircleHelp size={18} />
        </button>

        {/* Notifications Dropdown */}
        <div className="position-relative flex-shrink-0">
          <button
            type="button"
            className="btn btn-icon-only text-secondary position-relative"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="notification-bubble position-absolute">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="dropdown-menu-dark-custom dropdown-menu-end p-0 notifications-panel shadow-lg">
              <div className="p-3 border-bottom border-dark d-flex align-items-center justify-content-between">
                <span className="fw-semibold text-white small">Notifications</span>
                <span className="badge bg-primary-subtle text-primary px-2 py-0.5 rounded-pill small">
                  {unreadCount} New
                </span>
              </div>
              <div className="notification-list" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`notification-item p-3 border-bottom border-dark cursor-pointer transition-all ${
                      n.unread ? 'unread-bg' : ''
                    }`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      markAsRead(n.id);
                      setShowNotifications(false);
                      navigate(`/messages?id=${n.id}`);
                    }}
                    title="Click to view message details"
                  >
                    <div className="d-flex align-items-start gap-2">
                      <div className="notification-icon-wrapper mt-1">
                        {n.type === 'achievement' ? (
                          <Zap size={14} className="text-gold" />
                        ) : (
                          <CircleCheck size={14} className="text-success" />
                        )}
                      </div>
                      <div className="flex-grow-1 min-w-0">
                        <p className="text-white small fw-medium mb-1 text-truncate">{n.title}</p>
                        <p className="text-secondary small mb-1" style={{ fontSize: '0.75rem' }}>
                          {n.message}
                        </p>
                        <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                          {n.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-2 border-top border-dark d-flex align-items-center justify-content-between px-3">
                <button
                  type="button"
                  className="btn btn-link btn-sm text-secondary text-decoration-none p-0"
                  style={{ fontSize: '0.75rem' }}
                  onClick={markAllAsRead}
                >
                  Mark all as read
                </button>
                <button
                  type="button"
                  className="btn btn-link btn-sm text-warning text-decoration-none p-0 fw-semibold"
                  style={{ fontSize: '0.75rem' }}
                  onClick={() => {
                    setShowNotifications(false);
                    navigate('/messages');
                  }}
                >
                  View in Messages &rarr;
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Trigger */}
        <div className="position-relative flex-shrink-0">
          <button
            type="button"
            className="user-profile-btn d-flex align-items-center gap-1 gap-lg-2 p-1 pe-1 pe-lg-2 rounded-pill"
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
          >
            {customerProfile.avatarUrl ? (
              <img
                src={customerProfile.avatarUrl}
                alt={customerProfile.name || 'Member'}
                className="user-avatar-img rounded-circle"
                width={30}
                height={30}
              />
            ) : (
              <div
                className="user-avatar-img rounded-circle d-flex align-items-center justify-content-center bg-warning-subtle text-warning fw-bold"
                style={{ width: 30, height: 30, fontSize: '0.75rem' }}
              >
                {customerProfile.name ? customerProfile.name.charAt(0).toUpperCase() : <UserRound size={15} />}
              </div>
            )}
            <div className="d-none d-lg-flex flex-column text-start">
              <span className="user-name text-white fw-semibold small leading-none">
                {customerProfile.name || 'Setup Profile'}
              </span>
              <span className="user-tier text-gold" style={{ fontSize: '0.7rem' }}>
                Level {level} • {customerProfile.tierStatus}
              </span>
            </div>
            <ChevronDown size={14} className="text-secondary d-none d-lg-inline" />
          </button>

          {showUserMenu && (
            <div className="dropdown-menu-dark-custom dropdown-menu-end p-2 user-menu-panel shadow-lg">
              <div className="px-3 py-2 border-bottom border-dark mb-1">
                <p className="text-white small fw-bold mb-0">{customerProfile.name || 'VELOOP Member'}</p>
                <p className="text-secondary small mb-1" style={{ fontSize: '0.75rem' }}>
                  {customerProfile.email || 'No email configured'}
                </p>
                <Badge variant="gold" size="sm">
                  ID: {customerProfile.memberId}
                </Badge>
              </div>
              <button
                type="button"
                className="dropdown-item-custom w-100 text-start d-flex align-items-center gap-2 p-2 rounded small text-secondary"
                onClick={() => {
                  toggleTheme();
                }}
              >
                {theme === 'dark' ? (
                  <>
                    <Sun size={15} className="text-warning" /> Switch to Light Mode
                  </>
                ) : (
                  <>
                    <Moon size={15} className="text-primary" /> Switch to Dark Mode
                  </>
                )}
              </button>
              <button
                type="button"
                className="dropdown-item-custom w-100 text-start d-flex align-items-center gap-2 p-2 rounded small text-secondary"
                onClick={() => {
                  setShowUserMenu(false);
                  openProfileModal();
                }}
              >
                <UserRound size={15} className="text-gold" /> Personalize Profile
              </button>
              <Link
                to="/settings"
                className="dropdown-item-custom w-100 text-start d-flex align-items-center gap-2 p-2 rounded small text-secondary text-decoration-none"
                onClick={() => setShowUserMenu(false)}
              >
                <Settings size={15} /> Member Settings
              </Link>
              <button
                type="button"
                className="dropdown-item-custom w-100 text-start d-flex align-items-center gap-2 p-2 rounded small text-secondary"
                onClick={() => {
                  setShowUserMenu(false);
                  onOpenHelp();
                }}
              >
                <ShieldCheck size={15} /> System Compliance
              </button>
              <button
                type="button"
                className="dropdown-item-custom w-100 text-start d-flex align-items-center gap-2 p-2 rounded small text-secondary"
                onClick={() => {
                  setShowUserMenu(false);
                  window.dispatchEvent(new CustomEvent('veloop_replay_welcome'));
                }}
              >
                <Sparkles size={15} className="text-gold" /> Replay Welcome Intro
              </button>
              <div className="border-top border-dark my-1" />
              <button
                type="button"
                className="dropdown-item-custom w-100 text-start d-flex align-items-center gap-2 p-2 rounded small text-danger"
                onClick={async () => {
                  setShowUserMenu(false);
                  await signOut();
                  navigate('/');
                }}
              >
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
