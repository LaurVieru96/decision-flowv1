import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Button, Badge } from '../components/ui';
import { allModels, categories } from '../data';
import { PlayCircle } from 'lucide-react';

export const Models: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold gradient-text">Decision Models</h1>
        <p className="text-[var(--text-muted)] mt-2">
          Browse our collection of decision frameworks for common technical choices
        </p>
      </div>

      {categories.map(category => {
        const categoryModels = allModels.filter(m => m.category === category);
        
        return (
          <section key={category}>
            <h2 className="text-2xl font-semibold mb-4 text-[var(--text-primary)]">
              {category}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {categoryModels.map(model => (
                <Card key={model.id} hover>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                          {model.name}
                        </h3>
                        <p className="text-sm text-[var(--text-muted)] mt-1">
                          {model.description}
                        </p>
                      </div>
                      <Badge variant="info" size="sm">
                        {model.category}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-[var(--text-muted)]">Criteria</div>
                        <div className="font-semibold text-[var(--text-primary)]">
                          {model.criteria.length}
                        </div>
                      </div>
                      <div>
                        <div className="text-[var(--text-muted)]">Options</div>
                        <div className="font-semibold text-[var(--text-primary)]">
                          {model.alternatives.length}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[var(--border-color)]">
                      <div className="text-xs text-[var(--text-muted)] mb-2">Key Criteria:</div>
                      <div className="flex flex-wrap gap-2">
                        {model.criteria.slice(0, 4).map(criterion => (
                          <Badge key={criterion.id} size="sm">
                            {criterion.name}
                          </Badge>
                        ))}
                        {model.criteria.length > 4 && (
                          <Badge size="sm" variant="default">
                            +{model.criteria.length - 4} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Link to={`/playground?model=${model.id}`}>
                      <Button variant="primary" className="w-full">
                        <PlayCircle className="w-4 h-4 mr-2" />
                        Try This Model
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};
