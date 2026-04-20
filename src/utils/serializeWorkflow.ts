import type { SerializableWorkflow, WorkflowEdge, WorkflowNode } from '../types';

/** Strip React Flow internals — safe to POST as JSON. */
export function serializeWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): SerializableWorkflow {
  return {
    nodes: nodes.map((n) => ({
      id: n.id,
      type: n.type,
      position: n.position,
      data: n.data,
    })),
    edges: edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle,
    })),
  };
}
