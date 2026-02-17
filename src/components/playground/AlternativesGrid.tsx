import React from 'react';
import type { ScoredAlternative, Criterion } from '../../types';
import { Card, Badge } from '../ui';
import { Trophy, CheckCircle, XCircle } from 'lucide-react';

interface AlternativesGridProps {
  alternatives: ScoredAlternative[];
  criteria: Criterion[];
}

export const AlternativesGrid: React.FC<AlternativesGridProps> = ({ alternatives, criteria }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        Ranked Results
      </h3>

      <div className="grid gap-4">
        {alternatives.map((alt) => (
          <Card 
            key={alt.id} 
            variant="glass-strong"
            className={`${alt.rank === 1 ? 'ring-2 ring-primary-500' : ''}`}
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    {alt.rank === 1 && (
                      <Trophy className="w-5 h-5 text-yellow-400" />
                    )}
                    <h4 className="text-lg font-semibold text-[var(--text-primary)]">
                      {alt.name}
                    </h4>
                    <Badge variant={alt.rank === 1 ? 'success' : 'default'}>
                      #{alt.rank}
                    </Badge>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] mt-1">
                    {alt.description}
                  </p>
                </div>
                
                <div className="text-right">
                  <div className="text-3xl font-bold gradient-text">
                    {alt.totalScore.toFixed(1)}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {alt.normalizedScore.toFixed(0)}%
                  </div>
                </div>
              </div>

              {/* Score breakdown */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {criteria.map(criterion => {
                  const score = alt.scores[criterion.id] || 0;
                  return (
                    <div 
                      key={criterion.id}
                      className="p-2 rounded bg-[var(--bg-secondary)] border border-[var(--border-color)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[var(--text-muted)]">
                          {criterion.name}
                        </span>
                        <span className={`text-sm font-semibold ${
                          score >= 8 ? 'text-green-400' : 
                          score >= 6 ? 'text-blue-400' : 
                          score >= 4 ? 'text-yellow-400' : 
                          'text-red-400'
                        }`}>
                          {score}/10
                        </span>
                      </div>
                      <div className="mt-1 h-1 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            score >= 8 ? 'bg-green-500' : 
                            score >= 6 ? 'bg-blue-500' : 
                            score >= 4 ? 'bg-yellow-500' : 
                            'bg-red-500'
                          }`}
                          style={{ width: `${score * 10}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pros & Cons */}
              {(alt.pros || alt.cons) && (
                <div className="grid md:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-color)]">
                  {alt.pros && alt.pros.length > 0 && (
                    <div>
                      <h5 className="text-sm font-medium text-green-400 mb-2 flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Strengths
                      </h5>
                      <ul className="space-y-1">
                        {alt.pros.map((pro, idx) => (
                          <li key={idx} className="text-xs text-[var(--text-secondary)] flex items-start">
                            <span className="text-green-400 mr-2">+</span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {alt.cons && alt.cons.length > 0 && (
                    <div>
                      <h5 className="text-sm font-medium text-red-400 mb-2 flex items-center">
                        <XCircle className="w-4 h-4 mr-1" />
                        Tradeoffs
                      </h5>
                      <ul className="space-y-1">
                        {alt.cons.map((con, idx) => (
                          <li key={idx} className="text-xs text-[var(--text-secondary)] flex items-start">
                            <span className="text-red-400 mr-2">−</span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
