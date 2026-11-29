import React, { useState } from 'react';
import { useXP } from '../../hooks/useXP';
import { X, Coins, ShieldAlert, CircleCheck } from 'lucide-react';

export const RedemptionConfirmModal: React.FC = () => {
  const {
    rewardForConfirm,
    closeRedemptionConfirm,
    confirmRedemption,
    veBalance,
  } = useXP();

  const [acknowledged, setAcknowledged] = useState(false);

  if (!rewardForConfirm) return null;

  const reward = rewardForConfirm;
  const balanceAfter = Math.max(0, veBalance - reward.veCost);

  const handleConfirm = () => {
    confirmRedemption(reward);
    setAcknowledged(false);
  };

  return (
    <div className="modal-backdrop-custom d-flex align-items-center justify-content-center p-3">
      <div className="modal-content-custom veloop-card p-4 p-md-5 rounded-4 shadow-2xl max-w-md w-100 position-relative text-center">
        <button
          type="button"
          className="btn btn-sm btn-icon-only position-absolute top-0 end-0 m-3 text-secondary"
          onClick={closeRedemptionConfirm}
          aria-label="Close confirm modal"
        >
          <X size={20} />
        </button>

        <div className="p-3 rounded-circle bg-warning-subtle text-warning d-inline-flex align-items-center justify-content-center mb-3">
          <Coins size={32} />
        </div>

        <h4 className="text-white fw-bold mb-1">Confirm Redemption</h4>
        <p className="text-secondary small mb-4">
          You are redeeming <strong>{reward.title}</strong> using your demo points.
        </p>

        {/* Financial Breakdown */}
        <div className="p-3 rounded-3 bg-surface border border-subtle mb-4 text-start">
          <div className="d-flex justify-content-between small text-secondary mb-2">
            <span>Current VEs Balance:</span>
            <span className="text-white fw-bold">{veBalance.toLocaleString()} VEs</span>
          </div>
          <div className="d-flex justify-content-between small text-secondary mb-2">
            <span>Redemption Cost:</span>
            <span className="text-gold fw-bold">-{reward.veCost.toLocaleString()} VEs</span>
          </div>
          <div className="border-top border-dark pt-2 d-flex justify-content-between small">
            <span className="text-white fw-semibold">Balance After Redemption:</span>
            <span className="text-info fw-bold">{balanceAfter.toLocaleString()} VEs</span>
          </div>
        </div>

        {/* Prototype Acknowledgement Checkbox */}
        <div className="form-check text-start p-3 rounded-3 bg-dark border border-subtle mb-4">
          <input
            className="form-check-input ms-0 me-2"
            type="checkbox"
            id="simulatedTermsCheck"
            checked={acknowledged}
            onChange={(e) => setAcknowledged(e.target.checked)}
          />
          <label className="form-check-label text-secondary small" htmlFor="simulatedTermsCheck" style={{ fontSize: '0.78rem' }}>
            <ShieldAlert size={14} className="text-warning me-1 inline-block" />
            I understand this is an educational simulation transaction with zero real financial charges.
          </label>
        </div>

        {/* Buttons */}
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary rounded-pill px-4 flex-grow-1"
            onClick={closeRedemptionConfirm}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-warning rounded-pill px-4 flex-grow-1 fw-bold text-dark d-flex align-items-center justify-content-center gap-1"
            onClick={handleConfirm}
            disabled={!acknowledged}
          >
            <CircleCheck size={16} /> Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default RedemptionConfirmModal;
