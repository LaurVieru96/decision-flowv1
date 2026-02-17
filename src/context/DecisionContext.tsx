import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Decision } from '../types';

interface DecisionContextType {
  savedDecisions: Decision[];
  saveDecision: (decision: Decision) => void;
  deleteDecision: (id: string) => void;
  clearDecisions: () => void;
}

const DecisionContext = createContext<DecisionContextType | undefined>(undefined);

export const DecisionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedDecisions, setSavedDecisions] = useState<Decision[]>(() => {
    const stored = localStorage.getItem('devcriterion-decisions');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('devcriterion-decisions', JSON.stringify(savedDecisions));
  }, [savedDecisions]);

  const saveDecision = (decision: Decision) => {
    setSavedDecisions(prev => [decision, ...prev]);
  };

  const deleteDecision = (id: string) => {
    setSavedDecisions(prev => prev.filter(d => d.id !== id));
  };

  const clearDecisions = () => {
    setSavedDecisions([]);
  };

  return (
    <DecisionContext.Provider value={{ savedDecisions, saveDecision, deleteDecision, clearDecisions }}>
      {children}
    </DecisionContext.Provider>
  );
};

export const useDecisions = () => {
  const context = useContext(DecisionContext);
  if (!context) {
    throw new Error('useDecisions must be used within DecisionProvider');
  }
  return context;
};
