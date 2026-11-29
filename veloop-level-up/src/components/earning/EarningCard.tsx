import React from 'react';
import type { EarningTask } from '../../types/dashboard';
import { useXP } from '../../hooks/useXP';
import Badge from '../common/Badge';
import {
  UserCheck,
  CalendarCheck,
  BookOpen,
  Target,
  Share2,
  Users,
  Gem,
  CircleCheck,
  Clock,
} from 'lucide-react';

interface EarningCardProps {
  task: EarningTask;
}

const iconMap: Record<string, React.ReactNode> = {
  UserCheck: <UserCheck size={22} />,
  CalendarCheck: <CalendarCheck size={22} />,
  BookOpen: <BookOpen size={22} />,
  Target: <Target size={22} />,
  Share2: <Share2 size={22} />,
  Users: <Users size={22} />,
};

export const EarningCard: React.FC<EarningCardProps> = ({ task }) => {
  const { claimedTasks, claimTask } = useXP();
  const isClaimed = claimedTasks.includes(task.id);

  const handleClaim = () => {
    claimTask(task);
  };

  return (
    <div
      className={`earning-task-card veloop-card p-4 h-100 d-flex flex-column justify-content-between transition-all ${
        isClaimed ? 'earning-task-claimed' : ''
      }`}
    >
      <div>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div
            className={`task-icon-box p-2 rounded-3 d-flex align-items-center justify-content-center ${
              isClaimed ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'
            }`}
            style={{ width: '44px', height: '44px' }}
          >
            {iconMap[task.iconName] || <Gem size={22} />}
          </div>

          <Badge variant={isClaimed ? 'green' : 'gold'} size="sm">
            {isClaimed ? (
              <span className="d-flex align-items-center gap-1">
                <CircleCheck size={12} /> Claimed
              </span>
            ) : (
              <span className="d-flex align-items-center gap-1">
                <Clock size={12} /> Available
              </span>
            )}
          </Badge>
        </div>

        <span className="badge bg-dark border border-subtle text-secondary small mb-2 text-uppercase" style={{ fontSize: '0.68rem' }}>
          {task.category}
        </span>

        <h5 className="text-white fw-bold mb-2">{task.title}</h5>
        <p className="text-secondary small mb-3" style={{ minHeight: '40px' }}>
          {task.description}
        </p>
      </div>

      <div className="pt-3 border-top border-dark">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <span className="text-muted small">Reward</span>
          <span className="text-gold fw-bold d-flex align-items-center gap-1">
            <Gem size={14} /> +{task.xpReward} Demo XP
          </span>
        </div>

        <button
          type="button"
          className={`btn w-100 rounded-pill fw-semibold py-2 transition-all d-flex align-items-center justify-content-center gap-2 ${
            isClaimed
              ? 'btn-outline-secondary text-secondary disabled cursor-not-allowed'
              : 'btn-warning text-dark'
          }`}
          onClick={handleClaim}
          disabled={isClaimed}
        >
          {isClaimed ? (
            <>
              <CircleCheck size={16} className="text-success" /> Completed & Deposited
            </>
          ) : (
            task.buttonText
          )}
        </button>
      </div>
    </div>
  );
};

export default EarningCard;
