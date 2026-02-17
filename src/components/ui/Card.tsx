import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'glass-strong';
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  variant = 'glass',
  hover = false 
}) => {
  const baseClasses = 'rounded-xl p-6';
  const variantClasses = {
    default: 'bg-[var(--bg-secondary)] border border-[var(--border-color)]',
    glass: 'glass',
    'glass-strong': 'glass-strong',
  };
  const hoverClasses = hover ? 'hover:scale-[1.02] hover:shadow-xl transition-transform duration-200' : '';

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};
