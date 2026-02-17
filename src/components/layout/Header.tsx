import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lightbulb } from 'lucide-react';

export const Header: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="glass-strong border-b border-[var(--glass-border)] sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary-600 to-electric-600">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">DevCriterion</span>
          </Link>

          <nav className="flex items-center space-x-1">
            <NavLink to="/playground" active={isActive('/playground')}>
              Playground
            </NavLink>
            <NavLink to="/models" active={isActive('/models')}>
              Models
            </NavLink>
            <NavLink to="/journal" active={isActive('/journal')}>
              Journal
            </NavLink>
            <NavLink to="/about" active={isActive('/about')}>
              About
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

const NavLink: React.FC<{ to: string; active: boolean; children: React.ReactNode }> = ({ 
  to, 
  active, 
  children 
}) => {
  return (
    <Link
      to={to}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        active
          ? 'bg-primary-600 text-white'
          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
      }`}
    >
      {children}
    </Link>
  );
};
