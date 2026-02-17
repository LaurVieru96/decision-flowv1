import React from 'react';
import { Header } from './Header';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-8">
        {children}
      </main>
      <footer className="glass-strong border-t border-[var(--glass-border)] py-6">
        <div className="container mx-auto px-6 text-center text-sm text-[var(--text-muted)]">
          <p>DevCriterion - Make better technical decisions</p>
          <p className="mt-1">Built for developers, by developers</p>
        </div>
      </footer>
    </div>
  );
};
