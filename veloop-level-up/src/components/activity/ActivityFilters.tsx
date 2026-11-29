import React from 'react';
import { Search, ArrowUpDown } from 'lucide-react';

interface ActivityFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  sortOrder: 'newest' | 'oldest';
  onSortToggle: () => void;
}

const categories: { id: string; label: string }[] = [
  { id: 'all', label: 'All Activities' },
  { id: 'earning', label: 'Tasks' },
  { id: 'game', label: 'Mini-Game' },
  { id: 'tier', label: 'Level Promotions' },
  { id: 'milestone', label: 'Milestones' },
  { id: 'redemption', label: 'Redemptions' },
];

export const ActivityFilters: React.FC<ActivityFiltersProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortOrder,
  onSortToggle,
}) => {
  return (
    <div className="activity-filters-wrapper row g-3 align-items-center mb-4">
      {/* Search Input */}
      <div className="col-12 col-md-5">
        <div className="position-relative">
          <Search size={16} className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary pointer-events-none" />
          <input
            type="text"
            className="form-control form-control-sm search-input ps-5"
            placeholder="Search activity by name or keyword..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="col-12 col-md-5">
        <div className="d-flex flex-wrap gap-1">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`btn btn-sm rounded-pill px-3 py-1 ${
                selectedCategory === c.id
                  ? 'btn-warning text-dark fw-bold'
                  : 'btn-outline-secondary text-secondary'
              }`}
              style={{ fontSize: '0.75rem' }}
              onClick={() => onCategoryChange(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort Button */}
      <div className="col-12 col-md-2 text-md-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary rounded-pill text-white d-inline-flex align-items-center gap-2"
          onClick={onSortToggle}
        >
          <ArrowUpDown size={14} />
          <span style={{ fontSize: '0.75rem' }}>
            {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ActivityFilters;
