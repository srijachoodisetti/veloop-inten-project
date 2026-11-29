import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useNotifications } from '../context/NotificationContext';
import {
  Bell,
  Mail,
  Zap,
  CircleCheck,
  TrendingUp,
  Gift,
  ShieldCheck,
  Gamepad2,
  Trash2,
  ArrowRight,
  Inbox,
  CheckCheck,
  ArrowLeft,
} from 'lucide-react';
import Badge from '../components/common/Badge';

export const MessagesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();

  const idFromUrl = searchParams.get('id');
  const [selectedIdState, setSelectedIdState] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'game' | 'tier' | 'system'>('all');

  const selectedId = selectedIdState ?? idFromUrl ?? (notifications.length > 0 ? notifications[0].id : null);

  // Mark idFromUrl as read when arriving via notification bell click
  useEffect(() => {
    if (idFromUrl) {
      markAsRead(idFromUrl);
    }
  }, [idFromUrl, markAsRead]);

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return n.unread;
    if (filter === 'game') return n.type === 'game' || n.type === 'achievement';
    if (filter === 'tier') return n.type === 'tier';
    if (filter === 'system') return n.type === 'system';
    return true;
  });

  const selectedNotification =
    notifications.find((n) => n.id === selectedId) ||
    filteredNotifications[0] ||
    notifications[0];

  const handleSelect = (id: string) => {
    setSelectedIdState(id);
    markAsRead(id);
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'game':
        return <Gamepad2 size={16} className="text-warning" />;
      case 'achievement':
        return <Zap size={16} className="text-gold" />;
      case 'tier':
        return <TrendingUp size={16} className="text-info" />;
      case 'reward':
        return <Gift size={16} className="text-purple" style={{ color: '#c084fc' }} />;
      default:
        return <ShieldCheck size={16} className="text-success" />;
    }
  };

  return (
    <div className="messages-page-container">
      {/* Page Header */}
      <div className="veloop-card p-4 p-md-5 mb-4">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <Badge variant="gold" size="sm">
                Message Center
              </Badge>
              {unreadCount > 0 && (
                <Badge variant="blue" size="sm">
                  {unreadCount} Unread
                </Badge>
              )}
            </div>
            <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
              <Mail size={24} className="text-gold" /> Notification Messages
            </h2>
            <p className="text-secondary small mb-0" style={{ maxWidth: '640px' }}>
              Real-time verified notifications, tier progression updates, game session reports, and system alerts.
            </p>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-warning rounded-pill px-3 py-1.5 d-inline-flex align-items-center gap-1.5"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              <CheckCheck size={15} /> Mark All as Read
            </button>
            <Link
              to="/Lvl-Dashboard"
              className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1.5 text-secondary d-inline-flex align-items-center gap-1.5"
            >
              <ArrowLeft size={15} /> Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Main 2-Column Messages Layout */}
      <div className="row g-3 g-md-4">
        {/* Left Column: Messages List */}
        <div className="col-12 col-lg-5">
          <div className="veloop-card p-3 rounded-4 border border-subtle h-100 d-flex flex-column">
            {/* Filter Pills */}
            <div className="d-flex flex-wrap gap-1 mb-3 pb-2 border-bottom border-dark">
              <button
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-1 small ${
                  filter === 'all' ? 'btn-warning text-dark fw-bold' : 'btn-dark text-secondary'
                }`}
                style={{ fontSize: '0.75rem' }}
                onClick={() => setFilter('all')}
              >
                All ({notifications.length})
              </button>
              <button
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-1 small ${
                  filter === 'unread' ? 'btn-warning text-dark fw-bold' : 'btn-dark text-secondary'
                }`}
                style={{ fontSize: '0.75rem' }}
                onClick={() => setFilter('unread')}
              >
                Unread ({unreadCount})
              </button>
              <button
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-1 small ${
                  filter === 'game' ? 'btn-warning text-dark fw-bold' : 'btn-dark text-secondary'
                }`}
                style={{ fontSize: '0.75rem' }}
                onClick={() => setFilter('game')}
              >
                Games & XP
              </button>
              <button
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-1 small ${
                  filter === 'tier' ? 'btn-warning text-dark fw-bold' : 'btn-dark text-secondary'
                }`}
                style={{ fontSize: '0.75rem' }}
                onClick={() => setFilter('tier')}
              >
                Tiers
              </button>
            </div>

            {/* List Items */}
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-5 my-auto text-secondary">
                <Inbox size={36} className="mx-auto mb-2 opacity-50" />
                <p className="small mb-0">No notifications found in this category.</p>
              </div>
            ) : (
              <div className="messages-list flex-grow-1" style={{ maxHeight: '560px', overflowY: 'auto' }}>
                {filteredNotifications.map((n) => {
                  const isSelected = selectedNotification?.id === n.id;
                  return (
                    <div
                      key={n.id}
                      className={`p-3 rounded-3 mb-2 border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-warning bg-surface-elevated'
                          : n.unread
                          ? 'border-subtle bg-surface'
                          : 'border-transparent bg-transparent opacity-75'
                      }`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleSelect(n.id)}
                    >
                      <div className="d-flex align-items-start gap-2.5">
                        <div
                          className="p-2 rounded-2 flex-shrink-0 mt-0.5"
                          style={{ backgroundColor: 'rgba(28, 32, 53, 0.9)' }}
                        >
                          {getIconForType(n.type)}
                        </div>

                        <div className="flex-grow-1 min-w-0">
                          <div className="d-flex align-items-center justify-content-between gap-1 mb-1">
                            <span className={`small text-truncate ${n.unread ? 'text-white fw-bold' : 'text-secondary'}`}>
                              {n.title}
                            </span>
                            {n.unread && (
                              <span
                                className="rounded-circle bg-warning flex-shrink-0"
                                style={{ width: 7, height: 7 }}
                              />
                            )}
                          </div>
                          <p className="text-secondary small mb-1 line-clamp-2" style={{ fontSize: '0.76rem', lineHeight: 1.4 }}>
                            {n.message}
                          </p>
                          <span className="text-muted" style={{ fontSize: '0.68rem' }}>
                            {n.timestamp}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Detailed Message Reading View */}
        <div className="col-12 col-lg-7">
          <div className="veloop-card p-4 p-md-5 rounded-4 border border-subtle h-100 d-flex flex-column">
            {selectedNotification ? (
              <div className="d-flex flex-column h-100">
                {/* Message Header */}
                <div className="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-4 pb-3 border-bottom border-dark">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="p-3 rounded-3"
                      style={{ backgroundColor: 'rgba(245, 184, 61, 0.1)', border: '1px solid rgba(245, 184, 61, 0.25)' }}
                    >
                      {getIconForType(selectedNotification.type)}
                    </div>
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <Badge variant="gold" size="sm">
                          {selectedNotification.type.toUpperCase()}
                        </Badge>
                        <span className="text-muted small" style={{ fontSize: '0.72rem' }}>
                          {selectedNotification.timestamp}
                        </span>
                      </div>
                      <h4 className="text-white fw-bold mb-0 fs-5">{selectedNotification.title}</h4>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="d-flex align-items-center gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger rounded-pill px-3 py-1.5 d-inline-flex align-items-center gap-1"
                      onClick={() => {
                        deleteNotification(selectedNotification.id);
                        setSelectedIdState(null);
                      }}
                      title="Delete this message"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>

                {/* Sender Metadata */}
                <div className="p-3 rounded-3 bg-surface border border-subtle mb-4 d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <span className="text-secondary small">Sender:</span>
                    <strong className="text-white small">{selectedNotification.sender || 'VELOOP Platform Engine'}</strong>
                  </div>
                  <span className="badge bg-success-subtle text-success small d-inline-flex align-items-center gap-1">
                    <CircleCheck size={12} /> Verified System Dispatch
                  </span>
                </div>

                {/* Full Message Body */}
                <div className="mb-4 flex-grow-1">
                  <h6 className="text-secondary small fw-bold text-uppercase mb-2" style={{ letterSpacing: '0.08em' }}>
                    Message Content
                  </h6>
                  <p className="text-light fs-6" style={{ lineHeight: 1.7, fontSize: '0.92rem' }}>
                    {selectedNotification.fullMessage || selectedNotification.message}
                  </p>
                </div>

                {/* Direct Redirection CTA Button (if actionPath exists) */}
                {selectedNotification.actionPath && (
                  <div className="mt-auto pt-4 border-top border-dark d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <span className="text-secondary small">Related Action:</span>
                    <button
                      type="button"
                      className="btn btn-warning fw-semibold text-dark rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 shadow"
                      onClick={() => navigate(selectedNotification.actionPath!)}
                    >
                      {selectedNotification.actionLabel || 'Proceed to Feature'} <ArrowRight size={15} />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-5 my-auto text-secondary">
                <Bell size={42} className="mx-auto mb-3 opacity-30 text-gold" />
                <h5 className="text-white fw-bold mb-1">No Message Selected</h5>
                <p className="small mb-0">Choose a notification from the list on the left to read its complete details.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
