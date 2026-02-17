import React from 'react';
import type { ScoredAlternative, Criterion } from '../../types';
import { Card } from '../ui';
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

interface TradeoffVisualizerProps {
  alternatives: ScoredAlternative[];
  criteria: Criterion[];
}

export const TradeoffVisualizer: React.FC<TradeoffVisualizerProps> = ({ 
  alternatives, 
  criteria 
}) => {
  // Prepare data for radar chart (top 3 alternatives)
  const radarData = criteria.map(criterion => {
    const dataPoint: any = { criterion: criterion.name };
    alternatives.slice(0, 3).forEach(alt => {
      dataPoint[alt.name] = alt.scores[criterion.id] || 0;
    });
    return dataPoint;
  });

  // Prepare data for bar chart
  const barData = alternatives.map(alt => ({
    name: alt.name,
    score: alt.totalScore,
  }));

  const colors = ['#6366f1', '#3b82f6', '#8b5cf6'];

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        Trade-off Analysis
      </h3>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <Card>
          <h4 className="text-sm font-medium text-[var(--text-secondary)] mb-4">
            Multi-Dimensional Comparison
          </h4>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(148, 163, 184, 0.2)" />
              <PolarAngleAxis 
                dataKey="criterion" 
                tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 10]}
                tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              />
              {alternatives.slice(0, 3).map((alt, idx) => (
                <Radar
                  key={alt.id}
                  name={alt.name}
                  dataKey={alt.name}
                  stroke={colors[idx]}
                  fill={colors[idx]}
                  fillOpacity={0.3}
                />
              ))}
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        {/* Bar Chart */}
        <Card>
          <h4 className="text-sm font-medium text-[var(--text-secondary)] mb-4">
            Weighted Scores
          </h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
              <XAxis 
                type="number" 
                domain={[0, 10]}
                tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              />
              <YAxis 
                type="category" 
                dataKey="name"
                tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                width={100}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--bg-tertiary)', 
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="score" fill="#6366f1" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};
