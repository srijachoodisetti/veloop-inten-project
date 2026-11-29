import React from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import EarnMoreXP from '../components/earning/EarnMoreXP';
import Badge from '../components/common/Badge';
import { useXP } from '../hooks/useXP';
import { initialEarningTasks } from '../data/earningData';
import { CircleCheck, Clock } from 'lucide-react';

export const EarnMorePage: React.FC = () => {
  const { claimedTasks } = useXP();

  const totalTasks = initialEarningTasks.length;
  const completedCount = claimedTasks.length;
  const remainingCount = Math.max(0, totalTasks - completedCount);

  return (
    <div className="earn-more-page">
      <DisclaimerBanner />

      {/* Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between mb-4 gap-2">
        <div>
          <div className="d-flex align-items-center gap-2 mb-2">
            <Badge variant="blue" size="sm">
              Earning Hub
            </Badge>
            <Badge variant="green" size="sm">
              Instant Credit
            </Badge>
          </div>
          <h2 className="text-white fw-bold mb-1">Earn More XP</h2>
          <p className="text-secondary lead fs-6 mb-0">
            Complete high-impact fintech educational challenges, daily rituals, and community activities to level up.
          </p>
        </div>

        {/* Task completion summary */}
        <div className="d-flex align-items-center gap-3 p-3 rounded-4 bg-surface border border-subtle">
          <div className="d-flex align-items-center gap-2">
            <CircleCheck size={18} className="text-success" />
            <span className="small text-secondary">
              <strong className="text-white">{completedCount}</strong> of {totalTasks} Completed
            </span>
          </div>
          <div className="vr bg-secondary" style={{ height: '24px' }} />
          <div className="d-flex align-items-center gap-2">
            <Clock size={18} className="text-warning" />
            <span className="small text-secondary">
              <strong className="text-white">{remainingCount}</strong> Available
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <EarnMoreXP />
    </div>
  );
};

export default EarnMorePage;
