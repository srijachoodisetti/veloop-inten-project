import React from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import LevelRoadmap from '../components/dashboard/LevelRoadmap';
import NextLevelReward from '../components/dashboard/NextLevelReward';
import Badge from '../components/common/Badge';
import { initialLevels } from '../data/levelData';
import { useXP } from '../hooks/useXP';
import { TrendingUp, Zap, CircleCheck } from 'lucide-react';

export const LevelProgressPage: React.FC = () => {
  const { level: userLevel } = useXP();

  return (
    <div className="level-progress-page">
      <DisclaimerBanner />

      <div className="mb-4">
        <div className="d-flex align-items-center gap-2 mb-2">
          <Badge variant="gold" size="sm">
            Tier Matrix
          </Badge>
          <Badge variant="blue" size="sm">
            8 Levels Defined
          </Badge>
        </div>
        <h2 className="text-white fw-bold mb-1">Level-Up Journey & Tiers</h2>
        <p className="text-secondary lead fs-6">
          Detailed breakdown of requirements, privileges, and automated milestone unlocks as you rank up.
        </p>
      </div>

      {/* Interactive Visual Roadmap */}
      <LevelRoadmap />

      {/* Next Level Reward Spotlight */}
      <NextLevelReward />

      {/* Comprehensive Tier Matrix Table */}
      <div className="veloop-card p-4 p-md-5 mb-4">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div className="d-flex align-items-center gap-2">
            <TrendingUp size={22} className="text-gold" />
            <h4 className="text-white fw-bold mb-0">Tier Privileges & Perk Specifications</h4>
          </div>
          <Badge variant="purple" size="sm">
            Fintech Model
          </Badge>
        </div>

        <div className="d-md-none text-muted small mb-2">
          <span>← Swipe horizontally to inspect all tier columns →</span>
        </div>

        <div className="table-responsive">
          <table className="table table-dark table-borderless align-middle mb-0" style={{ minWidth: '640px' }}>
            <thead>
              <tr className="border-bottom border-dark text-secondary small text-uppercase">
                <th scope="col" className="pb-3 ps-3">Level Rank</th>
                <th scope="col" className="pb-3">Title</th>
                <th scope="col" className="pb-3">Required XP</th>
                <th scope="col" className="pb-3">Milestone Grant</th>
                <th scope="col" className="pb-3">Key Privileges</th>
                <th scope="col" className="pb-3 text-end pe-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {initialLevels.map((lvl) => {
                const isPassed = lvl.level < userLevel;
                const isCurrent = lvl.level === userLevel;

                return (
                  <tr key={lvl.level} className="border-bottom border-dark">
                    <td className="ps-3 py-3">
                      <span className={`badge rounded-circle ${isCurrent ? 'bg-warning text-dark' : 'bg-dark text-white'} p-2`} style={{ width: 32, height: 32 }}>
                        {lvl.level}
                      </span>
                    </td>
                    <td className="text-white fw-semibold">{lvl.title}</td>
                    <td className="text-secondary small">{lvl.requiredXP.toLocaleString()} XP</td>
                    <td>
                      <span className="text-gold fw-semibold small d-flex align-items-center gap-1">
                        <Zap size={13} /> {lvl.rewardValue}
                      </span>
                    </td>
                    <td>
                      <span className="text-secondary small">{lvl.perks.slice(0, 2).join(' • ')}</span>
                    </td>
                    <td className="text-end pe-3">
                      {isPassed && (
                        <Badge variant="green" size="sm">
                          <CircleCheck size={12} className="me-1" /> Completed
                        </Badge>
                      )}
                      {isCurrent && (
                        <Badge variant="gold" size="sm" dot>
                          Current
                        </Badge>
                      )}
                      {!isPassed && !isCurrent && (
                        <Badge variant="silver" size="sm">
                          Locked
                        </Badge>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LevelProgressPage;
