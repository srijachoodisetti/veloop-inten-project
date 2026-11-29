import React, { useState } from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import Badge from '../components/common/Badge';
import { useXP } from '../hooks/useXP';
import { useAuth } from '../hooks/useAuth';
import {
  UserRound,
  Bell,
  Save,
  LogOut,
  Mail,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const {
    xp,
    level,
    customerProfile,
    notificationPreferences,
    updateCustomerProfile,
    updateNotificationPreferences,
  } = useXP();
  const { currentUser, signOut, resetPassword } = useAuth();

  // Local form state for profile
  const [profileName, setProfileName] = useState(customerProfile.name);
  const [profileEmail, setProfileEmail] = useState(customerProfile.email || currentUser?.email || '');
  const [profileRole, setProfileRole] = useState(customerProfile.role);
  const [profileCurrency, setProfileCurrency] = useState(customerProfile.preferredCurrency || 'USD ($)');
  const [resetSent, setResetSent] = useState(false);

  // Local form state for notification preferences
  const [notifMilestones, setNotifMilestones] = useState(notificationPreferences.tierMilestones);
  const [notifStreak, setNotifStreak] = useState(notificationPreferences.dailyStreak);
  const [notifGameEvents, setNotifGameEvents] = useState(notificationPreferences.gameEvents);
  const [notifSecurity, setNotifSecurity] = useState(notificationPreferences.securityAlerts);

  const [activeTab, setActiveTab] = useState<'profile' | 'notifications'>('profile');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({
      name: profileName,
      email: profileEmail,
      role: profileRole,
      preferredCurrency: profileCurrency,
    });
  };

  const handleToggleNotification = (key: keyof typeof notificationPreferences, value: boolean) => {
    if (key === 'tierMilestones') setNotifMilestones(value);
    if (key === 'dailyStreak') setNotifStreak(value);
    if (key === 'gameEvents') setNotifGameEvents(value);
    if (key === 'securityAlerts') setNotifSecurity(value);

    updateNotificationPreferences({ [key]: value });
  };

  return (
    <div className="settings-page">
      <DisclaimerBanner />

      <div className="mb-4">
        <div className="d-flex align-items-center gap-2 mb-2">
          <Badge variant="blue" size="sm">
            Customer Account
          </Badge>
        </div>
        <h2 className="text-white fw-bold mb-1">Account & Preferences</h2>
        <p className="text-secondary lead fs-6 mb-0">
          Manage your customer identity and customize your notification delivery preferences.
        </p>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="d-flex flex-wrap gap-2 mb-4 border-bottom border-dark pb-3">
        <button
          type="button"
          className={`btn rounded-pill px-4 py-2 small fw-semibold ${
            activeTab === 'profile' ? 'btn-warning text-dark' : 'btn-outline-secondary text-secondary'
          }`}
          onClick={() => setActiveTab('profile')}
        >
          <UserRound size={15} className="me-1 inline-block" /> Profile & Identity
        </button>

        <button
          type="button"
          className={`btn rounded-pill px-4 py-2 small fw-semibold ${
            activeTab === 'notifications' ? 'btn-warning text-dark' : 'btn-outline-secondary text-secondary'
          }`}
          onClick={() => setActiveTab('notifications')}
        >
          <Bell size={15} className="me-1 inline-block" /> Notification Rules
        </button>
      </div>

      {/* Tab 1: Profile & Identity */}
      {activeTab === 'profile' && (
        <div className="row g-4">
          <div className="col-12 col-lg-7">
            <div className="veloop-card p-4 p-md-5">
              <h5 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
                <UserRound size={20} className="text-gold" /> Edit Customer Profile
              </h5>
              <p className="text-secondary small mb-4">
                Update customer identity variables. Changes immediately reflect across the topbar, sidebar, and dashboard greetings.
              </p>

              <form onSubmit={handleSaveProfile}>
                <div className="mb-3">
                  <label htmlFor="settingsName" className="form-label text-secondary small text-uppercase">Full Display Name</label>
                  <input
                    id="settingsName"
                    type="text"
                    className="form-control"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="settingsEmail" className="form-label text-secondary small text-uppercase">Email Address</label>
                  <input
                    id="settingsEmail"
                    type="email"
                    className="form-control"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    placeholder="alex.morgan@example.com"
                  />
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-12 col-sm-6">
                    <label htmlFor="settingsRole" className="form-label text-secondary small text-uppercase">Account Tier Title</label>
                    <select
                      id="settingsRole"
                      className="form-select"
                      value={profileRole}
                      onChange={(e) => setProfileRole(e.target.value)}
                    >
                      <option value="Rewards Member">Rewards Member</option>
                      <option value="Gold VIP Client">Gold VIP Client</option>
                      <option value="Platinum Ambassador">Platinum Ambassador</option>
                      <option value="Apex Wealth Tier">Apex Wealth Tier</option>
                    </select>
                  </div>

                  <div className="col-12 col-sm-6">
                    <label htmlFor="settingsCurrency" className="form-label text-secondary small text-uppercase">Display Currency</label>
                    <select
                      id="settingsCurrency"
                      className="form-select"
                      value={profileCurrency}
                      onChange={(e) => setProfileCurrency(e.target.value)}
                    >
                      <option value="USD ($)">USD ($)</option>
                      <option value="EUR (€)">EUR (€)</option>
                      <option value="GBP (£)">GBP (£)</option>
                      <option value="INR (₹)">INR (₹)</option>
                      <option value="SGD (S$)">SGD (S$)</option>
                    </select>
                  </div>
                </div>

                <div className="d-flex justify-content-end">
                  <button
                    type="submit"
                    className="btn btn-warning rounded-pill px-4 text-dark fw-bold d-flex align-items-center gap-2"
                  >
                    <Save size={16} /> Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="veloop-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <h5 className="text-white fw-bold mb-3">Customer Profile Card</h5>
                <div className="p-4 rounded-4 bg-surface border border-subtle text-center mb-3">
                  {customerProfile.avatarUrl ? (
                    <img
                      src={customerProfile.avatarUrl}
                      alt={customerProfile.name || 'Member'}
                      className="rounded-circle border border-warning mb-3"
                      width={72}
                      height={72}
                    />
                  ) : (
                    <div
                      className="rounded-circle border border-warning mb-3 mx-auto d-flex align-items-center justify-content-center bg-warning-subtle text-warning fw-bold"
                      style={{ width: 72, height: 72, fontSize: '1.75rem' }}
                    >
                      {customerProfile.name ? customerProfile.name.charAt(0).toUpperCase() : <UserRound size={36} />}
                    </div>
                  )}
                  <h5 className="text-white fw-bold mb-1">{customerProfile.name || 'VELOOP Member'}</h5>
                  <span className="text-secondary small d-block mb-2">{customerProfile.email || 'No email specified'}</span>
                  <Badge variant="gold" size="md">
                    Level {level} • {customerProfile.tierStatus}
                  </Badge>

                  <div className="row g-2 mt-3 pt-3 border-top border-dark text-start">
                    <div className="col-6">
                      <span className="text-muted small d-block">MEMBER SINCE</span>
                      <span className="text-white small fw-semibold">{customerProfile.joinedDate}</span>
                    </div>
                    <div className="col-6">
                      <span className="text-muted small d-block">TOTAL XP</span>
                      <span className="text-gold small fw-bold">{xp.toLocaleString()} XP</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Account Authentication & Session */}
              <div className="p-3 rounded-3 bg-surface border border-subtle mt-3">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="small text-white fw-semibold">Authentication & Session</span>
                  <Badge variant="green" size="sm">
                    {currentUser?.providerData[0]?.providerId === 'google.com' ? 'Google Account' : 'Password Account'}
                  </Badge>
                </div>
                <p className="text-muted small mb-2">
                  Signed in as <code>{currentUser?.email || 'Active User'}</code>
                </p>
                <div className="d-flex flex-wrap gap-2 mt-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-warning rounded-pill d-inline-flex align-items-center gap-1"
                    onClick={async () => {
                      if (currentUser?.email) {
                        await resetPassword(currentUser.email);
                        setResetSent(true);
                      }
                    }}
                    disabled={resetSent}
                  >
                    <Mail size={13} /> {resetSent ? 'Reset Email Sent!' : 'Reset Password'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger rounded-pill d-inline-flex align-items-center gap-1"
                    onClick={() => signOut()}
                  >
                    <LogOut size={13} /> Sign Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Notification Preferences */}
      {activeTab === 'notifications' && (
        <div className="veloop-card p-4 p-md-5">
          <h5 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
            <Bell size={20} className="text-info" /> Customer Notification Preferences
          </h5>
          <p className="text-secondary small mb-4">
            Configure how you receive event triggers, tier upgrade alerts, and security notifications.
          </p>

          <div className="list-group list-group-flush bg-transparent">
            <div className="list-group-item bg-transparent text-white border-dark d-flex align-items-center justify-content-between py-3 px-0">
              <div>
                <h6 className="mb-0 fw-semibold">Tier Milestone & Level-Up Notifications</h6>
                <span className="text-secondary small">Receive in-app alerts when eligible for automated VEs grant unlocks.</span>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={notifMilestones}
                  onChange={(e) => handleToggleNotification('tierMilestones', e.target.checked)}
                />
              </div>
            </div>

            <div className="list-group-item bg-transparent text-white border-dark d-flex align-items-center justify-content-between py-3 px-0">
              <div>
                <h6 className="mb-0 fw-semibold">Daily Streak Alerts</h6>
                <span className="text-secondary small">Notify 2 hours before daily streak cycle rollover to prevent streak loss.</span>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={notifStreak}
                  onChange={(e) => handleToggleNotification('dailyStreak', e.target.checked)}
                />
              </div>
            </div>

            <div className="list-group-item bg-transparent text-white border-dark d-flex align-items-center justify-content-between py-3 px-0">
              <div>
                <h6 className="mb-0 fw-semibold">Quick Tap Mini-Game Bonus Hours</h6>
                <span className="text-secondary small">Alert when double-multiplier reflex sprint windows are open.</span>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={notifGameEvents}
                  onChange={(e) => handleToggleNotification('gameEvents', e.target.checked)}
                />
              </div>
            </div>

            <div className="list-group-item bg-transparent text-white border-dark d-flex align-items-center justify-content-between py-3 px-0">
              <div>
                <h6 className="mb-0 fw-semibold">Security & Audit Digest</h6>
                <span className="text-secondary small">Log all session activities and security alerts.</span>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={notifSecurity}
                  onChange={(e) => handleToggleNotification('securityAlerts', e.target.checked)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;