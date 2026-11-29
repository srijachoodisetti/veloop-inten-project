import React from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import XPActivity from '../components/activity/XPActivity';
import Badge from '../components/common/Badge';

export const ActivityPage: React.FC = () => {
  return (
    <div className="activity-page">
      <DisclaimerBanner />

      <div className="mb-4">
        <div className="d-flex align-items-center gap-2 mb-2">
          <Badge variant="purple" size="sm">
            Audited Ledger
          </Badge>
          <Badge variant="gold" size="sm">
            Real-Time Updates
          </Badge>
        </div>
        <h2 className="text-white fw-bold mb-1">XP Activity Ledger</h2>
        <p className="text-secondary lead fs-6 mb-0">
          Complete, searchable audit trail of all experience points earned via mini-games, daily tasks, and level-ups.
        </p>
      </div>

      <XPActivity />
    </div>
  );
};

export default ActivityPage;
