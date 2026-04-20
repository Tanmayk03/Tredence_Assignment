import type { AutomationDefinition, SerializableWorkflow, SimulationStep } from '../types';
import type { WorkflowApi } from './workflowApi';
import { nodeTitle, orderedNodeIds } from '../utils/simulationOrder';

const automations: AutomationDefinition[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
];

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * In-memory stand-in for GET /automations and POST /simulate.
 * Mimics network latency so UI loading states can be tested later.
 */
export const mockWorkflowApi: WorkflowApi = {
  async getAutomations() {
    await sleep(120);
    return structuredClone(automations);
  },

  async simulate(workflow: SerializableWorkflow) {
    await sleep(200);
    const order = orderedNodeIds(workflow);
    const byId = new Map(workflow.nodes.map((n) => [n.id, n]));
    const steps: SimulationStep[] = order.map((nodeId, idx) => {
      const n = byId.get(nodeId);
      const title = n?.data ? nodeTitle(n.data) : nodeId;
      const detail =
        n?.type === 'automated' && n.data.kind === 'automated'
          ? `Run action "${n.data.actionId || 'unset'}" with params ${JSON.stringify(n.data.actionParams)}`
          : `Execute ${n?.type ?? 'node'}`;
      return {
        order: idx + 1,
        nodeId,
        nodeType: n?.type ?? 'unknown',
        title,
        detail,
      };
    });
    return steps;
  },
};
