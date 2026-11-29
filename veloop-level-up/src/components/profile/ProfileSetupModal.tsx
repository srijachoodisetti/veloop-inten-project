import React, { useState } from 'react';
import { useXP } from '../../hooks/useXP';
import { UserRound, Sparkles, X, CircleCheck } from 'lucide-react';
import Badge from '../common/Badge';

export const ProfileSetupModal: React.FC = () => {
  const { profileModalOpen, closeProfileModal, customerProfile, updateCustomerProfile } = useXP();

  const [name, setName] = useState(customerProfile.name || '');
  const [email, setEmail] = useState(customerProfile.email || '');
  const [role, setRole] = useState(customerProfile.role || 'Rewards Explorer');
  const [currency, setCurrency] = useState(customerProfile.preferredCurrency || 'USD ($)');

  if (!profileModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || 'Rewards Explorer';
    updateCustomerProfile({
      name: finalName,
      email: email.trim(),
      role: role.trim() || 'Rewards Explorer',
      preferredCurrency: currency,
      isProfileConfigured: true,
    });
    closeProfileModal();
  };

  return (
    <div className="modal-backdrop-custom d-flex align-items-center justify-content-center p-3 animate-fade-in">
      <div className="modal-content-custom veloop-card p-4 p-md-5 rounded-4 shadow-2xl max-w-lg w-100 position-relative border border-warning">
        <button
          type="button"
          className="btn btn-sm btn-icon-only position-absolute top-0 end-0 m-3 text-secondary"
          onClick={closeProfileModal}
          aria-label="Close setup modal"
        >
          <X size={20} />
        </button>

        <div className="d-flex align-items-center gap-3 mb-3">
          <div className="p-3 rounded-3 bg-warning-subtle text-warning shadow-sm">
            <UserRound size={28} />
          </div>
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <h4 className="text-white fw-bold mb-0">Set Up Your Profile</h4>
              <Badge variant="gold" size="sm">
                Personalize
              </Badge>
            </div>
            <span className="text-secondary small">Welcome to VELOOP Rewards</span>
          </div>
        </div>

        <p className="text-secondary small mb-4">
          Enter your name and details to personalize your rewards dashboard. Your name will appear across your tier roadmap, activity ledger, and milestone certificates.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="text-secondary small d-block mb-1 fw-semibold">
              Your Name or Nickname <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control bg-surface text-white border-subtle rounded-3 py-2"
              placeholder="e.g. Morgan Davis, Alex, etc."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="row g-3 mb-3">
            <div className="col-12 col-sm-6">
              <label className="text-secondary small d-block mb-1">Preferred Role / Title</label>
              <input
                type="text"
                className="form-control form-control-sm bg-surface text-white border-subtle rounded-3"
                placeholder="e.g. Fintech Explorer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
            <div className="col-12 col-sm-6">
              <label className="text-secondary small d-block mb-1">Currency Format</label>
              <select
                className="form-select form-select-sm bg-surface text-white border-subtle rounded-3"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="USD ($)">USD ($)</option>
                <option value="EUR (€)">EUR (€)</option>
                <option value="GBP (£)">GBP (£)</option>
                <option value="CAD ($)">CAD ($)</option>
                <option value="AUD ($)">AUD ($)</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="text-secondary small d-block mb-1">Email (Optional)</label>
            <input
              type="email"
              className="form-control form-control-sm bg-surface text-white border-subtle rounded-3"
              placeholder="Optional contact email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="p-3 rounded-3 bg-surface border border-subtle mb-4">
            <div className="d-flex align-items-center gap-2">
              <CircleCheck size={16} className="text-success flex-shrink-0" />
              <span className="small text-secondary" style={{ fontSize: '0.74rem' }}>
                All profile information is stored privately in your browser storage. You can change this anytime in Settings.
              </span>
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-end gap-2 pt-2 border-top border-dark">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary rounded-pill px-3"
              onClick={closeProfileModal}
            >
              Skip for now
            </button>
            <button
              type="submit"
              className="btn btn-sm btn-warning rounded-pill px-4 text-dark fw-bold d-inline-flex align-items-center gap-2 shadow"
            >
              <Sparkles size={16} /> Save & Enter Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetupModal;
