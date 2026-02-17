import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'info';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default',
  size = 'md' 
}) => {
  const variantClasses = {
    default: 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-color)]',
    success: 'bg-green-950 text-green-400 border border-green-800',
    warning: 'bg-yellow-950 text-yellow-400 border border-yellow-800',
    info: 'bg-primary-950 text-primary-400 border border-primary-800',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span className={`inline-flex items-center rounded-full font-medium ${variantClasses[variant]} ${sizeClasses[size]}`}>
      {children}
    </span>
  );
};
