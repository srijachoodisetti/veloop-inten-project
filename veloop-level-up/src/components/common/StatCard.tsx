import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subValue?: string;
  icon: React.ReactNode;
  iconBg?: string;
  badgeText?: string;
  badgeVariant?: 'gold' | 'blue' | 'purple' | 'green' | 'silver';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subValue,
  icon,
  iconBg = 'rgba(245, 184, 61, 0.15)',
  badgeText,
  badgeVariant = 'gold',
  className = '',
}) => {
  return (
    <div className={`veloop-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between ${className}`}>
      <div>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div
            className="d-flex align-items-center justify-content-center rounded-3 p-2 border border-subtle"
            style={{ background: iconBg, width: '44px', height: '44px' }}
          >
            {icon}
          </div>
          {badgeText && (
            <span className={`veloop-badge veloop-badge-${badgeVariant} veloop-badge-sm shadow-sm`}>
              {badgeText}
            </span>
          )}
        </div>
        <div>
          <span className="text-secondary small fw-semibold text-uppercase tracking-wider" style={{ fontSize: '0.72rem' }}>
            {title}
          </span>
          <h4 className="text-white fw-bold mb-1 mt-1 tracking-tight">{value}</h4>
        </div>
      </div>
      {subValue && (
        <div className="pt-2 mt-2 border-top border-dark">
          <p className="text-muted small mb-0" style={{ fontSize: '0.75rem', lineHeight: '1.4' }}>
            {subValue}
          </p>
        </div>
      )}
    </div>
  );
};

export default StatCard;
