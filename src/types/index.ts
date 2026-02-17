export interface Criterion {
  id: string;
  name: string;
  description: string;
  weight: number;
  defaultWeight: number;
  explanation?: string; // For learning mode
}

export interface Alternative {
  id: string;
  name: string;
  description: string;
  scores: Record<string, number>; // criterionId -> score (0-10)
  pros?: string[];
  cons?: string[];
}

export interface DecisionModel {
  id: string;
  name: string;
  description: string;
  category: string;
  criteria: Criterion[];
  alternatives: Alternative[];
  learningContent?: {
    overview: string;
    tradeoffs: string[];
    hiddenCosts: string[];
  };
}

export interface ScoredAlternative extends Alternative {
  totalScore: number;
  normalizedScore: number;
  rank: number;
}

export interface Decision {
  id: string;
  modelId: string;
  modelName: string;
  timestamp: number;
  criteria: Criterion[];
  results: ScoredAlternative[];
  winner: ScoredAlternative;
  notes?: string;
}

export type PresetMode = 'fast' | 'balanced' | 'performance';

export interface PresetWeights {
  [criterionId: string]: number;
}

export interface ModelPresets {
  fast: PresetWeights;
  balanced: PresetWeights;
  performance: PresetWeights;
}
