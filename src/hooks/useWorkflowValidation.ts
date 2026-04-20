import { useMemo } from 'react';
import type { WorkflowEdge, WorkflowNode } from '../types';
import { validateWorkflowStructure } from '../utils/workflowGraph';

/** Pure validation derived from canvas state — usable before simulation/export. */
export function useWorkflowValidation(nodes: WorkflowNode[], edges: WorkflowEdge[]) {
  return useMemo(() => validateWorkflowStructure(nodes, edges), [nodes, edges]);
}
