import type { DecisionModel } from '../types';
import { backendStackModel } from './models/backendStack';
import { stateManagementModel } from './models/stateManagement';
import { databaseModel } from './models/database';
import { architectureModel } from './models/architecture';
import { buyVsBuildModel } from './models/buyVsBuild';

export const allModels: DecisionModel[] = [
  backendStackModel,
  stateManagementModel,
  databaseModel,
  architectureModel,
  buyVsBuildModel,
];

export const getModelById = (id: string): DecisionModel | undefined => {
  return allModels.find(model => model.id === id);
};

export const getModelsByCategory = (category: string): DecisionModel[] => {
  return allModels.filter(model => model.category === category);
};

export const categories = Array.from(new Set(allModels.map(m => m.category)));
