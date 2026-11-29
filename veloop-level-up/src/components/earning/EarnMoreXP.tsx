import React from 'react';
import { initialEarningTasks } from '../../data/earningData';
import EarningCard from './EarningCard';
import Badge from '../common/Badge';
import { CircleHelp } from 'lucide-react';
import Tooltip from '../common/Tooltip';

export const EarnMoreXP: React.FC = () => {
  return (
    <section className="earn-more-section mb-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between mb-4 gap-2">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <h4 className="text-white fw-bold mb-0">Earning Opportunities</h4>
            <Badge variant="blue" size="sm">
              6 Active Modules
            </Badge>
          </div>
          <p className="text-secondary small mb-0">
            Complete tasks, verify simulated activities, and instantly deposit demo XP to reach your Level 5 milestone.
          </p>
        </div>

        <Tooltip content="All tasks reward simulated educational XP. Claimed one-time rewards cannot be duplicated.">
          <button type="button" className="btn btn-sm btn-outline-secondary rounded-pill text-secondary d-flex align-items-center gap-1">
            <CircleHelp size={14} /> Earning Rules
          </button>
        </Tooltip>
      </div>

      <div className="row g-4">
        {initialEarningTasks.map((task) => (
          <div key={task.id} className="col-12 col-md-6 col-lg-4">
            <EarningCard task={task} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default EarnMoreXP;
