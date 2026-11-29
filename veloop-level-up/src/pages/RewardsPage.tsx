import React, { useState } from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import Badge from '../components/common/Badge';
import { initialRewards } from '../data/rewardsData';
import { useXP } from '../hooks/useXP';
import { Coins, CircleCheck, Lock, ShieldCheck, Eye, Gift } from 'lucide-react';
import type { RewardItem } from '../types/dashboard';

export const RewardsPage: React.FC = () => {
  const {
    veBalance,
    level: userLevel,
    claimedRewards,
    openRewardDetail,
    openRedemptionConfirm,
  } = useXP();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'Fintech Perk', label: 'Fintech Perks' },
    { id: 'Cosmetic Skin', label: 'Cosmetic Skins' },
    { id: 'Bonus Multiplier', label: 'Game Boosts' },
    { id: 'VIP Access', label: 'VIP Services' },
  ];

  const filteredRewards = initialRewards.filter((r) => {
    if (selectedCategory === 'all') return true;
    return r.category === selectedCategory;
  });

  return (
    <div className="rewards-page">
      <DisclaimerBanner />

      {/* Header and Balance Card */}
      <div className="row g-4 align-items-center mb-4">
        <div className="col-12 col-lg-8">
          <div className="d-flex align-items-center gap-2 mb-2">
            <Badge variant="gold" size="sm">
              Rewards Catalogue
            </Badge>
          </div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Gift size={24} className="text-gold" /> Customer Rewards Catalogue
          </h2>
          <p className="text-secondary lead fs-6 mb-0">
            Redeem your accumulated VEs for interface cosmetics, tier privilege waivers, and priority benefits.
          </p>
        </div>

        <div className="col-12 col-lg-4 text-lg-end">
          <div className="p-3 rounded-4 bg-surface border border-warning d-inline-block text-start w-100">
            <span className="text-muted small text-uppercase tracking-wider d-block mb-1">
              Available VE Balance
            </span>
            <div className="d-flex align-items-baseline gap-2">
              <Coins size={24} className="text-info" />
              <h3 className="text-white fw-bold mb-0">{veBalance.toLocaleString()}</h3>
              <span className="text-gold fw-semibold">VEs</span>
            </div>
            <span className="text-secondary small" style={{ fontSize: '0.72rem' }}>
              Redeemable points for perks & boosts
            </span>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4 border-bottom border-dark pb-3">
        <div className="d-flex align-items-center gap-2">
          <Gift size={18} className="text-warning" />
          <h5 className="text-white fw-bold mb-0">Available Perks ({initialRewards.length})</h5>
        </div>

        <div className="d-flex flex-wrap gap-1">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`btn btn-sm rounded-pill px-3 py-1 ${
                selectedCategory === c.id
                  ? 'btn-outline-warning active text-gold'
                  : 'btn-outline-secondary text-secondary'
              }`}
              style={{ fontSize: '0.75rem' }}
              onClick={() => setSelectedCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Catalogue Grid */}
      <div className="row g-4 mb-4">
        {filteredRewards.map((item: RewardItem) => {
          const isOwned = claimedRewards.includes(item.id);
          const isLevelLocked = userLevel < item.requiredLevel;
          const cost = item.veCost || 0;
          const canAfford = veBalance >= cost;

          return (
            <div key={item.id} className="col-12 col-md-6 col-lg-4">
              <div className="veloop-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="badge bg-dark border border-subtle text-secondary small text-uppercase">
                      {item.category}
                    </span>
                    <Badge variant={isOwned ? 'green' : isLevelLocked ? 'silver' : 'gold'} size="sm">
                      {isOwned ? (
                        <span className="d-flex align-items-center gap-1">
                          <CircleCheck size={12} /> Claimed
                        </span>
                      ) : isLevelLocked ? (
                        <span className="d-flex align-items-center gap-1">
                          <Lock size={12} /> Level {item.requiredLevel} Req.
                        </span>
                      ) : (
                        <span>{item.badgeText}</span>
                      )}
                    </Badge>
                  </div>

                  <h5 className="text-white fw-bold mb-2">{item.title}</h5>
                  <p className="text-secondary small mb-3">{item.description}</p>
                </div>

                <div className="pt-3 border-top border-dark">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="text-muted small">Redeem Cost</span>
                    <span className="text-info fw-bold d-flex align-items-center gap-1">
                      <Coins size={14} /> {cost === 0 ? 'Free on Level Up' : `${cost.toLocaleString()} VEs`}
                    </span>
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                      onClick={() => openRewardDetail(item)}
                      title="Inspect Reward Terms"
                    >
                      <Eye size={14} className="me-1" /> Details
                    </button>

                    <button
                      type="button"
                      className={`btn btn-sm rounded-pill px-3 flex-grow-1 fw-semibold ${
                        isOwned
                          ? 'btn-outline-secondary disabled'
                          : isLevelLocked
                          ? 'btn-outline-secondary disabled'
                          : canAfford
                          ? 'btn-warning text-dark'
                          : 'btn-outline-danger disabled'
                      }`}
                      onClick={() => openRedemptionConfirm(item)}
                      disabled={isOwned || isLevelLocked || !canAfford}
                    >
                      {isOwned
                        ? 'Active'
                        : isLevelLocked
                        ? `Lvl ${item.requiredLevel} Required`
                        : canAfford
                        ? cost === 0
                          ? 'Claim Grant'
                          : 'Redeem'
                        : 'Insufficient VEs'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety Notice */}
      <div className="p-4 rounded-4 bg-surface border border-subtle d-flex align-items-center gap-3">
        <ShieldCheck size={28} className="text-warning flex-shrink-0" />
        <div>
          <h6 className="text-white fw-bold mb-1">Rewards Economy Disclosure</h6>
          <p className="text-secondary small mb-0">
            Redemption vouchers and digital perks generated on VELOOP are exclusive member reward items.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;