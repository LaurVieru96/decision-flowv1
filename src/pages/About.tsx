import React from 'react';
import { Card } from '../components/ui';
import { Lightbulb, Target, Users, Code } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center">
        <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-primary-600 to-electric-600 mb-6">
          <Lightbulb className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold gradient-text mb-4">About DevCriterion</h1>
        <p className="text-xl text-[var(--text-secondary)]">
          A lightweight decision companion for developers
        </p>
      </div>

      <Card variant="glass-strong" className="p-8">
        <h2 className="text-2xl font-bold mb-4">What is DevCriterion?</h2>
        <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
          DevCriterion is a developer-friendly tool for making better technical decisions. 
          It helps you compare options objectively, understand trade-offs clearly, and 
          generate structured decision summaries.
        </p>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          Think of it as <strong className="text-[var(--text-primary)]">"Notion for architecture decisions"</strong> or{' '}
          <strong className="text-[var(--text-primary)]">"Figma for trade-offs"</strong> — 
          not enterprise governance software.
        </p>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-lg bg-primary-950">
              <Target className="w-6 h-6 text-primary-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Our Mission</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Help developers make confident technical decisions by providing 
                structured frameworks and clear trade-off analysis.
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-lg bg-electric-950">
              <Users className="w-6 h-6 text-electric-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Who It's For</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Individual developers, indie hackers, small startup teams, and 
                tech leads in early-stage projects.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card variant="glass-strong" className="p-8">
        <h2 className="text-2xl font-bold mb-4">Philosophy</h2>
        <div className="space-y-4 text-[var(--text-secondary)]">
          <div className="flex items-start space-x-3">
            <div className="text-primary-400 font-bold mt-1">1.</div>
            <p>
              <strong className="text-[var(--text-primary)]">Start simple, scale up as needed.</strong>{' '}
              Most decisions don't require complex frameworks. Use the simplest model that works.
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="text-primary-400 font-bold mt-1">2.</div>
            <p>
              <strong className="text-[var(--text-primary)]">Trade-offs over absolutes.</strong>{' '}
              There's rarely a "best" choice. Every option has strengths and weaknesses.
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="text-primary-400 font-bold mt-1">3.</div>
            <p>
              <strong className="text-[var(--text-primary)]">Learn from the process.</strong>{' '}
              The value isn't just in the answer — it's in understanding why.
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="text-primary-400 font-bold mt-1">4.</div>
            <p>
              <strong className="text-[var(--text-primary)]">No tracking, no signup.</strong>{' '}
              Your decisions are yours. Everything runs client-side.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start space-x-4">
          <div className="p-3 rounded-lg bg-gradient-to-br from-primary-600 to-electric-600">
            <Code className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">Tech Stack</h3>
            <p className="text-sm text-[var(--text-secondary)] mb-3">
              Built with modern web technologies for a fast, responsive experience.
            </p>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'].map(tech => (
                <span 
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-color)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card variant="glass-strong" className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to make better decisions?</h2>
        <p className="text-[var(--text-secondary)] mb-6">
          No signup required. No tracking. Just clarity.
        </p>
        <a href="/playground" className="inline-block">
          <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary-600 to-electric-600 text-white font-medium hover:from-primary-500 hover:to-electric-500 shadow-lg hover:shadow-xl transition-all">
            Try DevCriterion Now
          </button>
        </a>
      </Card>
    </div>
  );
};
