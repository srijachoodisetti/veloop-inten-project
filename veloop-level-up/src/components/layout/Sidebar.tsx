import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  Gift,
  History,
  Settings,
  X,
  Zap,
  ChevronRight,
  ExternalLink,
  Gamepad2,
  LogOut,
} from 'lucide-react';
import type { NavSection } from '../../types/navigation';
import { useXP } from '../../hooks/useXP';
import Badge from '../common/Badge';

interface SidebarProps {
  sections: NavSection[];
  isOpen: boolean;
  onClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={18} />,
  TrendingUp: <TrendingUp size={18} />,
  Gamepad2: <Gamepad2 size={18} />,
  Gift: <Gift size={18} />,
  History: <History size={18} />,
  Settings: <Settings size={18} />,
  Zap: <Zap size={18} />,
  LogOut: <LogOut size={18} />,
};

export const Sidebar: React.FC<SidebarProps> = ({
  sections,
  isOpen,
  onClose,
  collapsed,
}) => {
  const location = useLocation();
  const { xp, level, xpRequiredForNext, progressPercent, nextLevelReward, customerProfile } = useXP();

  return (
    <aside className={`veloop-sidebar ${isOpen ? 'show' : ''} ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand Header */}
      <div className="sidebar-brand-wrapper d-flex align-items-center justify-content-between px-3 py-3 border-bottom border-dark">
        <NavLink to="/Lvl-Dashboard" className="d-flex align-items-center gap-2 brand-logo text-decoration-none" onClick={onClose}>
          <div className="logo-icon-box d-flex align-items-center justify-content-center">
            <span className="fw-bold text-gold" style={{ fontSize: '1.15rem' }}>V</span>
          </div>
          {!collapsed && (
            <div className="d-flex flex-column">
              <span className="brand-title fw-bold text-white tracking-wide">
                VELOOP<span className="text-gold">.</span>
              </span>
              <span className="brand-subtitle text-muted text-uppercase">Rewards Hub</span>
            </div>
          )}
        </NavLink>

        {/* Mobile close button */}
        <button
          type="button"
          className="btn btn-sm btn-icon-only text-secondary d-lg-none"
          onClick={onClose}
          aria-label="Close Sidebar"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="sidebar-nav-container py-3">
        {sections.map((section, sIdx) => (
          <div key={section.title || sIdx} className="nav-group mb-3">
            {section.title && !collapsed && (
              <div className="nav-group-header px-4 mb-2">
                <span className="nav-group-title text-uppercase">{section.title}</span>
              </div>
            )}
            <ul className="list-unstyled mb-0 px-2">
              {section.items.map((item) => {
                const isActive =
                  location.pathname === item.path ||
                  (item.path === '/Lvl-Dashboard' && location.pathname === '/');

                return (
                  <li key={item.id} className="nav-item-wrapper mb-1">
                    <NavLink
                      to={item.path}
                      className={`sidebar-nav-btn w-100 d-flex align-items-center ${
                        isActive ? 'active' : ''
                      }`}
                      onClick={() => {
                        if (window.innerWidth < 768) onClose();
                      }}
                      title={collapsed ? item.label : undefined}
                    >
                      <span className="nav-icon-box">{iconMap[item.iconName] || <LayoutDashboard size={18} />}</span>
                      {!collapsed && (
                        <>
                          <span className="nav-label flex-grow-1 text-start ms-3">{item.label}</span>
                          {item.badge && (
                            <Badge variant={item.badgeColor || 'blue'} size="sm">
                              {item.badge}
                            </Badge>
                          )}
                          {isActive && <ChevronRight size={14} className="ms-2 active-arrow" />}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer Level Progress Card */}
      {!collapsed && (
        <NavLink
          to="/level-progress"
          className="sidebar-footer-card mx-3 p-3 rounded-3 mb-3 text-decoration-none d-block transition-all hover-lift"
          onClick={() => {
            if (window.innerWidth < 768) onClose();
          }}
          title="Click to view full 8-level roadmap"
        >
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="small text-gold fw-semibold d-flex align-items-center gap-1">
              <TrendingUp size={14} /> Level {level}
            </span>
            <Badge variant="gold" size="sm">
              {customerProfile.tierStatus}
            </Badge>
          </div>
          <div className="d-flex justify-content-between text-secondary small mb-1">
            <span className="text-truncate me-1" style={{ maxWidth: '120px' }}>Next: {nextLevelReward}</span>
            <span className="text-white fw-medium">{progressPercent}%</span>
          </div>
          <div className="progress progress-dark" style={{ height: '6px' }}>
            <div
              className="progress-bar bg-gold-gradient"
              role="progressbar"
              style={{ width: `${progressPercent}%` }}
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
          <div className="d-flex justify-content-between small text-secondary mt-2">
            <span>{xp.toLocaleString()} XP</span>
            <span>{xpRequiredForNext.toLocaleString()} XP</span>
          </div>
        </NavLink>
      )}

      {/* Bottom Profile / System bar */}
      <div className="sidebar-bottom-bar px-3 py-2 border-top border-dark d-flex align-items-center justify-content-between">
        {!collapsed ? (
          <div className="d-flex align-items-center gap-2">
            <div className="status-indicator-dot online" />
            <span className="small text-secondary" style={{ fontSize: '0.75rem' }}>
              ID: {customerProfile.memberId}
            </span>
          </div>
        ) : (
          <div className="mx-auto">
            <div className="status-indicator-dot online" />
          </div>
        )}
        {!collapsed && (
          <span className="text-secondary small cursor-pointer hover-white" title="Task 16 Spec">
            <ExternalLink size={14} />
          </span>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
