import type { Edge, Node } from 'reactflow';

/** Palette / React Flow node.type values — kept in one place for scalability. */
export type WorkflowNodeKind = 'start' | 'task' | 'approval' | 'automated' | 'end';

/** Key–value row used by Start node metadata and Task custom fields. */
export type KeyValueRow = { key: string; value: string };

export type StartNodeData = {
  kind: 'start';
  title: string;
  metadata: KeyValueRow[];
};

export type TaskNodeData = {
  kind: 'task';
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValueRow[];
};

export type ApprovalNodeData = {
  kind: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
};

export type AutomatedNodeData = {
  kind: 'automated';
  title: string;
  /** Matches `AutomationDefinition.id` from GET /automations */
  actionId: string;
  /** Dynamic keys depend on selected action's `params` list */
  actionParams: Record<string, string>;
};

export type EndNodeData = {
  kind: 'end';
  message: string;
  summary: boolean;
};

/** Discriminated union — use `data.kind` to narrow in forms and validators. */
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;

export type WorkflowEdge = Edge;

/** Payload sent to POST /simulate — plain JSON, no React Flow class instances. */
export type SerializableWorkflow = {
  nodes: Array<Pick<WorkflowNode, 'id' | 'type' | 'position' | 'data'>>;
  edges: Array<Pick<WorkflowEdge, 'id' | 'source' | 'target' | 'sourceHandle' | 'targetHandle'>>;
};

export type AutomationDefinition = {
  id: string;
  label: string;
  params: string[];
};

export type SimulationStep = {
  order: number;
  nodeId: string;
  nodeType: string;
  title: string;
  detail: string;
};
