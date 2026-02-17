import React from 'react';
import { Card, Button, Badge } from '../components/ui';
import { useDecisions } from '../context/DecisionContext';
import { Trash2, Download, Calendar } from 'lucide-react';
import { exportAsMarkdown } from '../utils/scoring';

export const Journal: React.FC = () => {
  const { savedDecisions, deleteDecision, clearDecisions } = useDecisions();

  const handleExport = (decision: any) => {
    const markdown = exportAsMarkdown(
      decision.modelName,
      decision.criteria,
      decision.results,
      decision.winner,
      decision.notes
    );
    
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${decision.modelId}-${decision.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Decision Journal</h1>
          <p className="text-[var(--text-muted)] mt-2">
            Your personal log of technical decisions
          </p>
        </div>
        
        {savedDecisions.length > 0 && (
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={() => {
              if (confirm('Clear all saved decisions?')) {
                clearDecisions();
              }
            }}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      {savedDecisions.length === 0 ? (
        <Card className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold mb-2">No decisions saved yet</h3>
          <p className="text-[var(--text-muted)] mb-6">
            Start making decisions in the playground and save them here
          </p>
          <a href="/playground">
            <Button>Go to Playground</Button>
          </a>
        </Card>
      ) : (
        <div className="grid gap-6">
          {savedDecisions.map(decision => (
            <Card key={decision.id} variant="glass-strong">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                      {decision.modelName}
                    </h3>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-[var(--text-muted)]">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(decision.timestamp).toLocaleDateString()}
                      </div>
                      <div>
                        {new Date(decision.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      variant="secondary" 
                      size="sm"
                      onClick={() => handleExport(decision)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        if (confirm('Delete this decision?')) {
                          deleteDecision(decision.id);
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </Button>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-[var(--text-secondary)]">
                      Winner
                    </span>
                    <Badge variant="success">
                      #{decision.winner.rank}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">
                        {decision.winner.name}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] mt-1">
                        {decision.winner.description}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold gradient-text">
                        {decision.winner.totalScore.toFixed(1)}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        score
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-[var(--text-secondary)] mb-2">
                    Criteria Used
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {decision.criteria.map(criterion => (
                      <Badge key={criterion.id} size="sm">
                        {criterion.name} ({criterion.weight})
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--border-color)]">
                  <div className="text-sm font-medium text-[var(--text-secondary)] mb-2">
                    All Options
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {decision.results.map(result => (
                      <div 
                        key={result.id}
                        className="p-2 rounded bg-[var(--bg-tertiary)] text-center"
                      >
                        <div className="text-sm font-medium text-[var(--text-primary)]">
                          {result.name}
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">
                          {result.totalScore.toFixed(1)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
