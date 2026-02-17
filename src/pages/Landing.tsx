import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { Lightbulb, Zap, BookOpen, Save, TrendingUp } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="space-y-16 animate-fade-in">
      {/* Hero Section */}
      <section className="text-center py-12">
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-primary-600 to-electric-600 mb-6">
          <Lightbulb className="w-12 h-12 text-white" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="gradient-text">DevCriterion</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-4 max-w-3xl mx-auto">
          Your lightweight decision companion for technical choices
        </p>
        
        <p className="text-lg text-[var(--text-muted)] mb-8 max-w-2xl mx-auto">
          Compare options objectively. Understand trade-offs clearly. Make confident technical decisions.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/playground">
            <Button size="lg">
              <Zap className="w-5 h-5 mr-2" />
              Start Deciding
            </Button>
          </Link>
          <Link to="/models">
            <Button variant="secondary" size="lg">
              <BookOpen className="w-5 h-5 mr-2" />
              Browse Models
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard
          icon={<Zap className="w-6 h-6" />}
          title="Decision Playground"
          description="Interactive scoring with live updates. Adjust weights, see results instantly."
        />
        <FeatureCard
          icon={<TrendingUp className="w-6 h-6" />}
          title="Trade-off Visualizer"
          description="Radar charts and comparisons. Understand strengths and weaknesses at a glance."
        />
        <FeatureCard
          icon={<Save className="w-6 h-6" />}
          title="Decision Journal"
          description="Save decisions. Export as Markdown. Track your reasoning over time."
        />
        <FeatureCard
          icon={<BookOpen className="w-6 h-6" />}
          title="Learning Mode"
          description="Understand why criteria matter. Learn how experienced engineers think."
        />
      </section>

      {/* Value Prop */}
      <section className="max-w-4xl mx-auto">
        <Card variant="glass-strong" className="p-8">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Built for Developers
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">5+</div>
              <div className="text-sm text-[var(--text-muted)]">Decision Models</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">Smart</div>
              <div className="text-sm text-[var(--text-muted)]">Not Corporate</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">Free</div>
              <div className="text-sm text-[var(--text-muted)]">Client-Side Only</div>
            </div>
          </div>
        </Card>
      </section>

      {/* CTA */}
      <section className="text-center py-8">
        <h2 className="text-3xl font-bold mb-4">Ready to make better decisions?</h2>
        <p className="text-[var(--text-muted)] mb-6">
          No signup. No tracking. Just clarity.
        </p>
        <Link to="/playground">
          <Button size="lg">
            Try It Now
          </Button>
        </Link>
      </section>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({
  icon,
  title,
  description,
}) => {
  return (
    <Card hover className="text-center">
      <div className="inline-flex items-center justify-center p-3 rounded-lg bg-primary-950 text-primary-400 mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-[var(--text-muted)]">{description}</p>
    </Card>
  );
};
