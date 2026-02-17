import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, Button } from '../components/ui';
import { CriteriaPanel } from '../components/playground/CriteriaPanel';
import { AlternativesGrid } from '../components/playground/AlternativesGrid';
import { PresetModes } from '../components/playground/PresetModes';
import { TradeoffVisualizer } from '../components/playground/TradeoffVisualizer';
import { allModels } from '../data';
import type { Criterion, PresetMode, DecisionModel, Decision } from '../types';
import { rankAlternatives, applyPreset, generateExplanation, exportAsMarkdown } from '../utils/scoring';
import { useDecisions } from '../context/DecisionContext';
import { Download, Save, BookOpen, Info } from 'lucide-react';

export const Playground: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { saveDecision } = useDecisions();
  
  const modelId = searchParams.get('model') || allModels[0].id;
  const [selectedModel, setSelectedModel] = useState<DecisionModel>(
    allModels.find(m => m.id === modelId) || allModels[0]
  );
  const [criteria, setCriteria] = useState<Criterion[]>(selectedModel.criteria);
  const [currentPreset, setCurrentPreset] = useState<PresetMode | null>(null);
  const [showLearning, setShowLearning] = useState(false);

  useEffect(() => {
    const model = allModels.find(m => m.id === modelId) || allModels[0];
    setSelectedModel(model);
    setCriteria(model.criteria);
    setCurrentPreset(null);
  }, [modelId]);

  const handleModelChange = (newModelId: string) => {
    setSearchParams({ model: newModelId });
  };

  const handleWeightChange = (criterionId: string, weight: number) => {
    setCriteria(prev =>
      prev.map(c => (c.id === criterionId ? { ...c, weight } : c))
    );
    setCurrentPreset(null);
  };

  const handlePresetChange = (mode: PresetMode) => {
    const updated = applyPreset(selectedModel.criteria, mode);
    setCriteria(updated);
    setCurrentPreset(mode);
  };

  const handleReset = () => {
    setCriteria(selectedModel.criteria.map(c => ({ ...c, weight: c.defaultWeight })));
    setCurrentPreset(null);
  };

  const rankedAlternatives = rankAlternatives(selectedModel.alternatives, criteria);
  const winner = rankedAlternatives[0];

  const handleSave = () => {
    const decision: Decision = {
      id: Date.now().toString(),
      modelId: selectedModel.id,
      modelName: selectedModel.name,
      timestamp: Date.now(),
      criteria,
      results: rankedAlternatives,
      winner,
    };
    saveDecision(decision);
    alert('Decision saved to journal!');
  };

  const handleExport = () => {
    const markdown = exportAsMarkdown(
      selectedModel.name,
      criteria,
      rankedAlternatives,
      winner
    );
    
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedModel.id}-decision-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Decision Playground</h1>
          <p className="text-[var(--text-muted)] mt-1">
            Adjust weights, compare options, make confident decisions
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => setShowLearning(!showLearning)}>
            <BookOpen className="w-4 h-4 mr-2" />
            {showLearning ? 'Hide' : 'Show'} Learning
          </Button>
          <Button variant="secondary" size="sm" onClick={handleReset}>
            Reset Weights
          </Button>
          <Button variant="secondary" size="sm" onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button variant="primary" size="sm" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Model Selector */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Select Decision Model</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {allModels.map(model => (
              <button
                key={model.id}
                onClick={() => handleModelChange(model.id)}
                className={`p-4 rounded-lg border text-left transition-all ${
                  model.id === selectedModel.id
                    ? 'bg-primary-950 border-primary-500 ring-2 ring-primary-500'
                    : 'bg-[var(--bg-tertiary)] border-[var(--border-color)] hover:border-primary-500'
                }`}
              >
                <div className="font-semibold text-[var(--text-primary)]">{model.name}</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">{model.description}</div>
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Learning Content */}
      {showLearning && selectedModel.learningContent && (
        <Card variant="glass-strong" className="border-l-4 border-primary-500">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold mb-2">Understanding This Decision</h3>
                <p className="text-[var(--text-secondary)]">{selectedModel.learningContent.overview}</p>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-[var(--text-primary)] mb-2">Key Trade-offs</h4>
              <ul className="space-y-1">
                {selectedModel.learningContent.tradeoffs.map((tradeoff, idx) => (
                  <li key={idx} className="text-sm text-[var(--text-secondary)] flex items-start">
                    <span className="text-primary-400 mr-2">•</span>
                    {tradeoff}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-[var(--text-primary)] mb-2">Hidden Costs</h4>
              <ul className="space-y-1">
                {selectedModel.learningContent.hiddenCosts.map((cost, idx) => (
                  <li key={idx} className="text-sm text-[var(--text-secondary)] flex items-start">
                    <span className="text-yellow-400 mr-2">⚠</span>
                    {cost}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Preset Modes */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Quick Presets</h3>
          <PresetModes currentMode={currentPreset} onModeChange={handlePresetChange} />
        </div>
      </Card>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <CriteriaPanel
            criteria={criteria}
            onWeightChange={handleWeightChange}
            showExplanations={showLearning}
          />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <AlternativesGrid alternatives={rankedAlternatives} criteria={criteria} />
        </div>
      </div>

      {/* Visualizations */}
      <TradeoffVisualizer alternatives={rankedAlternatives} criteria={criteria} />

      {/* Winner Explanation */}
      {winner && (
        <Card variant="glass-strong" className="border-l-4 border-green-500">
          <h3 className="text-lg font-semibold mb-3 flex items-center">
            <span className="text-2xl mr-2">🏆</span>
            Why This Wins
          </h3>
          <div 
            className="prose prose-invert prose-sm max-w-none"
            dangerouslySetInnerHTML={{ 
              __html: generateExplanation(winner, criteria).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') 
            }}
          />
        </Card>
      )}
    </div>
  );
};
