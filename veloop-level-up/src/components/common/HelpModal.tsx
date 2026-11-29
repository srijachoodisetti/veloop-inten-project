import React from 'react';
import { X, ShieldAlert, Award, Zap, CircleHelp } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop-custom d-flex align-items-center justify-content-center p-3">
      <div className="modal-content-custom veloop-card p-4 p-md-5 rounded-4 shadow-2xl max-w-2xl w-100 position-relative">
        <button
          type="button"
          className="btn btn-sm btn-icon-only position-absolute top-0 end-0 m-3 text-secondary"
          onClick={onClose}
          aria-label="Close Help Modal"
        >
          <X size={20} />
        </button>

        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="p-3 rounded-3 bg-primary-subtle text-primary">
            <CircleHelp size={28} />
          </div>
          <div>
            <h4 className="text-white fw-bold mb-1">VELOOP Rewards & Level-Up Guide</h4>
            <span className="text-secondary small">System Architecture & Non-Gambling Fintech Policy</span>
          </div>
        </div>

        <div className="modal-scrollable-body" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {/* Section 1 */}
          <div className="mb-4">
            <h6 className="text-gold fw-bold d-flex align-items-center gap-2">
              <Zap size={16} /> 1. How Experience Points (XP) Work
            </h6>
            <p className="text-secondary small">
              XP measures your engagement across the VELOOP simulation platform. You earn XP by completing learning activities, taking part in the Quick Tap mini-game, maintaining daily logins, and finishing challenges. XP is cumulative and permanently tracks your rank progression across 8 membership tiers.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-4">
            <h6 className="text-info fw-bold d-flex align-items-center gap-2">
              <Award size={16} /> 2. What are Simulated VEs?
            </h6>
            <p className="text-secondary small">
              <strong>VEs (Velocity Enterprise simulated points)</strong> are educational rewards awarded on level promotions and milestones. They can be redeemed in the Rewards Catalog for simulated card skins, badges, and demo tier perks.
            </p>
          </div>

          {/* Section 3 - Compliance */}
          <div className="p-3 rounded-3 bg-surface border border-warning mb-4">
            <h6 className="text-warning fw-bold d-flex align-items-center gap-2 mb-2">
              <ShieldAlert size={18} /> 3. Strict Educational Fintech Compliance
            </h6>
            <ul className="text-secondary small ps-3 mb-0">
              <li>Points and VEs hold <strong>zero monetary value</strong> and cannot be converted to fiat currency, cryptocurrency, or real cash.</li>
              <li>No real money is wagered or deposited. There are zero gambling, casino, slot, roulette, or betting mechanisms.</li>
              <li>All reward unlocks and level-ups are strictly skill-and-engagement based demo milestones.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h6 className="text-success fw-bold d-flex align-items-center gap-2">
              <Award size={16} /> 4. Level Roadmap & Milestones
            </h6>
            <p className="text-secondary small mb-0">
              Your journey begins at Level 1 (Velocity Initiate) and scales up to Level 8 (Velocity Legend). Reaching Level 5 (8,000 XP) immediately unlocks the Velocity Platinum status along with the 500 VEs reward grant.
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-top border-dark d-flex justify-content-end">
          <button type="button" className="btn btn-warning px-4 py-2 fw-semibold rounded-pill text-dark" onClick={onClose}>
            Got it, Let's Level Up!
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;
