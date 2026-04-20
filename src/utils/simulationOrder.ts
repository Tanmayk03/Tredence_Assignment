import type { SerializableWorkflow, WorkflowNodeData } from '../types';

/** Walk workflow from the first Start node using BFS on directed edges. */
export function orderedNodeIds(workflow: SerializableWorkflow): string[] {
  const start = workflow.nodes.find((n) => n.type === 'start');
  if (!start) return workflow.nodes.map((n) => n.id);

  const outgoing = new Map<string, string[]>();
  for (const e of workflow.edges) {
    const list = outgoing.get(e.source) ?? [];
    list.push(e.target);
    outgoing.set(e.source, list);
  }

  const visited = new Set<string>();
  const order: string[] = [];
  const q = [start.id];
  visited.add(start.id);

  while (q.length) {
    const id = q.shift()!;
    order.push(id);
    for (const t of outgoing.get(id) ?? []) {
      if (!visited.has(t)) {
        visited.add(t);
        q.push(t);
      }
    }
  }

  // Append any disconnected leftovers deterministically
  for (const n of workflow.nodes) {
    if (!visited.has(n.id)) order.push(n.id);
  }
  return order;
}

export function nodeTitle(data: WorkflowNodeData): string {
  switch (data.kind) {
    case 'start':
    case 'task':
    case 'approval':
    case 'automated':
      return data.title || data.kind;
    case 'end':
      return data.message || 'End';
    default:
      return 'Node';
  }
}
