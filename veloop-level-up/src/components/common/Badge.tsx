import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'blue' | 'purple' | 'green' | 'silver' | 'slate';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'blue',
  size = 'sm',
  className = '',
  dot = false,
}) => {
  return (
    <span className={`veloop-badge veloop-badge-${variant} veloop-badge-${size} ${className}`}>
      {dot && <span className="veloop-badge-dot" />}
      {children}
    </span>
  );
};

export default Badge;
