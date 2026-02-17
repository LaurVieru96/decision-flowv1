import React from 'react';
import type { Criterion } from '../../types';
import { Slider, Card } from '../ui';
import { Info } from 'lucide-react';

interface CriteriaPanelProps {
  criteria: Criterion[];
  onWeightChange: (criterionId: string, weight: number) => void;
  showExplanations?: boolean;
}

export const CriteriaPanel: React.FC<CriteriaPanelProps> = ({ 
  criteria, 
  onWeightChange,
  showExplanations = false 
}) => {
  return (
    <Card className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">
          Criteria & Weights
        </h3>
        <span className="text-xs text-[var(--text-muted)]">
          Adjust importance (0-10)
        </span>
      </div>

      <div className="space-y-4">
        {criteria.map(criterion => (
          <div key={criterion.id} className="space-y-2">
            <Slider
              label={criterion.name}
              value={criterion.weight}
              onChange={(value) => onWeightChange(criterion.id, value)}
              min={0}
              max={10}
              step={1}
              description={criterion.description}
            />
            
            {showExplanations && criterion.explanation && (
              <div className="ml-4 p-3 rounded-lg bg-[var(--bg-tertiary)] border-l-2 border-primary-500">
                <div className="flex items-start space-x-2">
                  <Info className="w-4 h-4 text-primary-400 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-[var(--text-secondary)]">
                    {criterion.explanation}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};
