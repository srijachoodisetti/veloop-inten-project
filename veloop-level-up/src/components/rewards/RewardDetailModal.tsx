import React from 'react';
import { useXP } from '../../hooks/useXP';
import { X, Coins, ShieldCheck, CircleCheck, Lock, ArrowRight, Info } from 'lucide-react';
import Badge from '../common/Badge';

export const RewardDetailModal: React.FC = () => {
  const {
    selectedRewardForDetail,
    closeRewardDetail,
    openRedemptionConfirm,
    veBalance,
    level,
    claimedRewards,
  } = useXP();

  if (!selectedRewardForDetail) return null;

  const reward = selectedRewardForDetail;
  const isClaimed = claimedRewards.includes(reward.id);
  const isLocked = level < reward.requiredLevel;
  const canAfford = veBalance >= reward.veCost;

  return (
    <div className="modal-backdrop-custom d-flex align-items-center justify-content-center p-3">
      <div className="modal-content-custom veloop-card p-4 p-md-5 rounded-4 shadow-2xl max-w-lg w-100 position-relative">
        <button
          type="button"
          className="btn btn-sm btn-icon-only position-absolute top-0 end-0 m-3 text-secondary"
          onClick={closeRewardDetail}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="d-flex align-items-center gap-2 mb-2">
          <span className="badge bg-dark border border-subtle text-secondary small text-uppercase">
            {reward.category}
          </span>
          <Badge variant="blue" size="sm">
            {reward.deliveryType}
          </Badge>
        </div>

        <h3 className="text-white fw-bold mb-2">{reward.title}</h3>
        <p className="text-secondary small mb-4">{reward.description}</p>

        {/* Requirements & Pricing Pod */}
        <div className="p-3 rounded-3 bg-surface border border-subtle mb-4">
          <div className="row g-2 text-start">
            <div className="col-6">
              <span className="text-muted small d-block mb-1">REDEEM COST</span>
              <span className="text-gold fw-bold h5 mb-0 d-flex align-items-center gap-1">
                <Coins size={16} className="text-info" /> {reward.veCost === 0 ? 'Free on Level Up' : `${reward.veCost} VEs`}
              </span>
            </div>
            <div className="col-6">
              <span className="text-muted small d-block mb-1">TIER ELIGIBILITY</span>
              <span className="text-white fw-semibold small d-flex align-items-center gap-1">
                Level {reward.requiredLevel} {isLocked ? '(Locked)' : '(Eligible)'}
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Terms */}
        <div className="mb-4 text-start">
          <h6 className="text-white small fw-bold d-flex align-items-center gap-1 mb-2">
            <Info size={14} className="text-info" /> Specification & Demo Terms
          </h6>
          <p className="text-secondary small mb-0 p-3 rounded-2 bg-dark border border-dark" style={{ fontSize: '0.78rem' }}>
            {reward.detailedTerms}
          </p>
        </div>

        {/* Simulated Delivery Notice */}
        <div className="d-flex align-items-center gap-2 text-warning small mb-4 text-start">
          <ShieldCheck size={16} className="flex-shrink-0" />
          <span style={{ fontSize: '0.75rem' }}>
            Simulated catalog item. Instant code generation upon confirmation.
          </span>
        </div>

        {/* Action Button */}
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary rounded-pill px-4"
            onClick={closeRewardDetail}
          >
            Back
          </button>
          <button
            type="button"
            className={`btn rounded-pill px-4 flex-grow-1 fw-bold ${
              isClaimed
                ? 'btn-outline-secondary disabled'
                : isLocked
                ? 'btn-outline-secondary disabled'
                : canAfford
                ? 'btn-warning text-dark'
                : 'btn-outline-danger disabled'
            }`}
            onClick={() => openRedemptionConfirm(reward)}
            disabled={isClaimed || isLocked || !canAfford}
          >
            {isClaimed ? (
              <span className="d-flex align-items-center justify-content-center gap-1">
                <CircleCheck size={16} /> Already Redeemed
              </span>
            ) : isLocked ? (
              <span className="d-flex align-items-center justify-content-center gap-1">
                <Lock size={16} /> Requires Level {reward.requiredLevel}
              </span>
            ) : canAfford ? (
              <span className="d-flex align-items-center justify-content-center gap-1">
                Proceed to Redeem <ArrowRight size={16} />
              </span>
            ) : (
              'Insufficient VEs Balance'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RewardDetailModal;
