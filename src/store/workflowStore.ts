import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type EdgeChange,
  type NodeChange,
  type NodeRemoveChange,
} from 'reactflow';
import { create } from 'zustand';
import type { WorkflowEdge, WorkflowNode, WorkflowNodeData, WorkflowNodeKind } from '../types';
import { createDefaultNodeData } from '../utils/defaultNodeData';

type WorkflowState = {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  /** Mirrors React Flow selection — drives the config panel. */
  selectedNodeId: string | null;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  setSelectedNodeId: (id: string | null) => void;

  /** Add a node dropped from the palette onto the canvas. */
  addWorkflowNode: (kind: WorkflowNodeKind, position: { x: number; y: number }) => void;

  /**
   * Replace node.data (forms call this on change).
   * Keeps strong typing: callers must pass the full discriminated object.
   */
  updateNodeData: (id: string, data: WorkflowNodeData) => void;

  removeNode: (id: string) => void;
};

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,

  onNodesChange: (changes) => {
    const removedIds = new Set(
      changes
        .filter((c): c is NodeRemoveChange => c.type === 'remove')
        .map((c) => c.id),
    );
    const nodes = applyNodeChanges<WorkflowNodeData>(changes, get().nodes);
    let edges = get().edges;
    if (removedIds.size > 0) {
      edges = edges.filter((e) => !removedIds.has(e.source) && !removedIds.has(e.target));
    }
    const selected = get().selectedNodeId;
    set({
      nodes,
      edges,
      selectedNodeId: selected && removedIds.has(selected) ? null : selected,
    });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    set({ edges: addEdge(connection, get().edges) });
  },

  setSelectedNodeId: (id) => set({ selectedNodeId: id }),

  addWorkflowNode: (kind, position) => {
    const id = crypto.randomUUID();
    const data = createDefaultNodeData(kind);
    const node: WorkflowNode = {
      id,
      type: kind,
      position,
      data,
    };
    set({ nodes: [...get().nodes, node] });
  },

  updateNodeData: (id, data) => {
    set({
      nodes: get().nodes.map((n) => (n.id === id ? { ...n, data } : n)),
    });
  },

  removeNode: (id) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== id),
      edges: get().edges.filter((e) => e.source !== id && e.target !== id),
      selectedNodeId: get().selectedNodeId === id ? null : get().selectedNodeId,
    });
  },
}));
