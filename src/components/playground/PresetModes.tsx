import React from 'react';
import type { PresetMode } from '../../types';
import { Zap, Scale, Gauge } from 'lucide-react';

interface PresetModesProps {
  currentMode: PresetMode | null;
  onModeChange: (mode: PresetMode) => void;
}

export const PresetModes: React.FC<PresetModesProps> = ({ currentMode, onModeChange }) => {
  const modes: { mode: PresetMode; label: string; icon: React.ReactNode; description: string }[] = [
    {
      mode: 'fast',
      label: 'Fast',
      icon: <Zap className="w-4 h-4" />,
      description: 'Prioritize speed & DX',
    },
    {
      mode: 'balanced',
      label: 'Balanced',
      icon: <Scale className="w-4 h-4" />,
      description: 'Equal consideration',
    },
    {
      mode: 'performance',
      label: 'Performance',
      icon: <Gauge className="w-4 h-4" />,
      description: 'Optimize for scale',
    },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {modes.map(({ mode, label, icon, description }) => (
        <button
          key={mode}
          onClick={() => onModeChange(mode)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all ${
            currentMode === mode
              ? 'bg-primary-600 border-primary-500 text-white shadow-lg'
              : 'bg-[var(--bg-tertiary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:border-primary-500'
          }`}
        >
          {icon}
          <div className="text-left">
            <div className="text-sm font-medium">{label}</div>
            <div className="text-xs opacity-75">{description}</div>
          </div>
        </button>
      ))}
    </div>
  );
};
