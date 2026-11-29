import React, { useState } from 'react';
import { useXP } from '../../hooks/useXP';
import ActivityFilters from './ActivityFilters';
import Badge from '../common/Badge';
import { History, Zap, CircleCheck, AlertCircle } from 'lucide-react';

export const XPActivity: React.FC = () => {
  const { activityHistory } = useXP();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  // Filter records
  const filtered = activityHistory.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.referenceId && item.referenceId.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort records
  const sorted = [...filtered].sort((a, b) => {
    if (sortOrder === 'oldest') {
      return a.id.localeCompare(b.id);
    }
    return b.id.localeCompare(a.id);
  });

  const categoryBadgeVariant: Record<string, 'gold' | 'blue' | 'purple' | 'green' | 'silver'> = {
    tier: 'gold',
    game: 'purple',
    milestone: 'blue',
    earning: 'green',
    redemption: 'silver',
  };

  return (
    <div className="xp-activity-section veloop-card p-4 p-md-5 mb-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between mb-4 gap-2">
        <div className="d-flex align-items-center gap-2">
          <div className="p-2 rounded-2 bg-warning-subtle text-warning">
            <History size={20} />
          </div>
          <div>
            <h4 className="text-white fw-bold mb-0">XP Activity Ledger</h4>
            <span className="text-secondary small">Comprehensive audit trail of earned XP, mini-game bonuses, and reward milestones</span>
          </div>
        </div>

        <Badge variant="gold" size="sm">
          {sorted.length} Total Records
        </Badge>
      </div>

      {/* Filters and Search */}
      <ActivityFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortOrder={sortOrder}
        onSortToggle={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}
      />

      {/* Responsive Table / Card Layout */}
      {sorted.length === 0 ? (
        <div className="p-5 text-center rounded-3 bg-surface border border-subtle my-3">
          <AlertCircle size={36} className="text-muted mx-auto mb-2" />
          <h6 className="text-white fw-bold">No Matching Activity Records</h6>
          <p className="text-secondary small mb-3">
            Try adjusting your search query or switching category filters to view past ledger events.
          </p>
          <button
            type="button"
            className="btn btn-sm btn-outline-warning rounded-pill"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="d-md-none text-muted small mb-2">
            <span>← Swipe horizontally to review ledger details →</span>
          </div>
          <div className="table-responsive">
            <table className="table table-dark table-borderless align-middle mb-0 activity-custom-table" style={{ minWidth: '600px' }}>
              <thead>
                <tr className="border-bottom border-dark text-secondary small text-uppercase" style={{ fontSize: '0.72rem' }}>
                  <th scope="col" className="pb-3 ps-3">Activity Description</th>
                  <th scope="col" className="pb-3">Reference</th>
                  <th scope="col" className="pb-3">Category</th>
                  <th scope="col" className="pb-3">Date</th>
                  <th scope="col" className="pb-3">Status</th>
                  <th scope="col" className="pb-3 text-end pe-3">XP Impact</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((item) => (
                  <tr key={item.id} className="activity-row border-bottom border-dark">
                    <td className="ps-3 py-3">
                      <div className="d-flex align-items-center gap-3">
                        <div className="activity-dot-indicator rounded-circle" />
                        <div>
                          <span className="text-white fw-semibold d-block">{item.title}</span>
                          <span className="text-muted small d-none d-sm-block" style={{ fontSize: '0.75rem' }}>
                            {item.description}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <code className="text-gold small" style={{ fontSize: '0.72rem' }}>
                        {item.referenceId || `TXN-${item.id.slice(-6)}`}
                      </code>
                    </td>
                    <td>
                      <Badge variant={categoryBadgeVariant[item.category] || 'blue'} size="sm">
                        {item.category.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="text-secondary small">{item.date}</td>
                    <td>
                      <span className="text-success small d-flex align-items-center gap-1">
                        <CircleCheck size={14} /> {item.status}
                      </span>
                    </td>
                    <td className="text-end pe-3">
                      <span className="text-gold fw-bold d-inline-flex align-items-center gap-1">
                        <Zap size={14} /> +{item.xpEarned.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default XPActivity;
