import React from 'react';

interface ProgressBarProps {
  value: number; // 0 to 100
  height?: number | string;
  variant?: 'gold' | 'blue' | 'purple' | 'green';
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  height = 8,
  variant = 'gold',
  showLabel = false,
  animated = true,
  className = '',
}) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  const variantClassMap: Record<string, string> = {
    gold: 'bg-gold-gradient',
    blue: 'bg-info',
    purple: 'bg-primary',
    green: 'bg-success',
  };

  return (
    <div className={`veloop-progress-wrapper ${className}`}>
      {showLabel && (
        <div className="d-flex justify-content-between text-secondary small mb-1">
          <span>Progress</span>
          <span className="text-white fw-bold">{clampedValue}%</span>
        </div>
      )}
      <div
        className="progress progress-dark"
        style={{ height: typeof height === 'number' ? `${height}px` : height }}
      >
        <div
          className={`progress-bar ${variantClassMap[variant] || 'bg-gold-gradient'} ${
            animated ? 'progress-bar-striped progress-bar-animated' : ''
          }`}
          role="progressbar"
          style={{ width: `${clampedValue}%`, transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}
          aria-valuenow={clampedValue}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
