import type { WorkflowEdge, WorkflowNode } from '../types';

/** Build adjacency for undirected connectivity checks. */
function buildAdjacency(
  nodeIds: Set<string>,
  edges: WorkflowEdge[],
): Map<string, Set<string>> {
  const adj = new Map<string, Set<string>>();
  for (const id of nodeIds) adj.set(id, new Set());
  for (const e of edges) {
    if (!nodeIds.has(e.source) || !nodeIds.has(e.target)) continue;
    adj.get(e.source)!.add(e.target);
    adj.get(e.target)!.add(e.source);
  }
  return adj;
}

function bfsReachable(start: string, adj: Map<string, Set<string>>): Set<string> {
  const seen = new Set<string>();
  const q = [start];
  seen.add(start);
  while (q.length) {
    const cur = q.pop()!;
    for (const nxt of adj.get(cur) ?? []) {
      if (!seen.has(nxt)) {
        seen.add(nxt);
        q.push(nxt);
      }
    }
  }
  return seen;
}

/**
 * Workflow rules:
 * - At least one Start and one End node
 * - Every node lies in a single connected component (undirected view of edges)
 */
export function validateWorkflowStructure(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[],
): string[] {
  const issues: string[] = [];
  const hasStart = nodes.some((n) => n.type === 'start');
  const hasEnd = nodes.some((n) => n.type === 'end');
  if (!hasStart) issues.push('Add at least one Start node.');
  if (!hasEnd) issues.push('Add at least one End node.');
  if (nodes.length === 0) return issues;

  const ids = new Set(nodes.map((n) => n.id));
  const adj = buildAdjacency(ids, edges);
  const start = nodes[0]!.id;
  const reachable = bfsReachable(start, adj);
  if (reachable.size !== ids.size) {
    issues.push('All nodes must be connected (no isolated groups).');
  }
  return issues;
}
