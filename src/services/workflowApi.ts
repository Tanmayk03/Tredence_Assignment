import type { AutomationDefinition, SerializableWorkflow, SimulationStep } from '../types';

/**
 * API boundary — swap `mockWorkflowApi` for a real HTTP client without
 * touching React components.
 */
export type WorkflowApi = {
  getAutomations(): Promise<AutomationDefinition[]>;
  simulate(workflow: SerializableWorkflow): Promise<SimulationStep[]>;
};
