import { Handle, Position, type NodeProps } from 'reactflow';
import type { WorkflowNodeData } from '../types';
import { nodeTitle } from '../utils/simulationOrder';

const shell =
  'min-w-[140px] rounded-lg border bg-white px-3 py-2 text-sm shadow-sm transition-shadow';
const selectedRing = 'ring-2 ring-sky-500 ring-offset-2';
const handle =
  '!h-3 !w-3 !bg-slate-600 !border-2 !border-white shadow-sm';

function NodeChrome({
  color,
  label,
  selected,
  children,
}: {
  color: string;
  label: string;
  selected: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`${shell} border-slate-200 ${selected ? selectedRing : ''}`}>
      <div className={`mb-1 text-[10px] font-semibold uppercase tracking-wide ${color}`}>{label}</div>
      <div className="font-medium text-slate-800">{children}</div>
    </div>
  );
}

/** Start: only outgoing */
export function StartNode({ data, selected }: NodeProps<WorkflowNodeData>) {
  return (
    <div className="relative">
      <NodeChrome color="text-emerald-600" label="Start" selected={!!selected}>
        {nodeTitle(data)}
      </NodeChrome>
      <Handle type="source" position={Position.Bottom} className={handle} />
    </div>
  );
}

/** Task / Approval / Automated: in + out */
export function TaskNode({ data, selected }: NodeProps<WorkflowNodeData>) {
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className={handle} />
      <NodeChrome color="text-sky-600" label="Task" selected={!!selected}>
        {nodeTitle(data)}
      </NodeChrome>
      <Handle type="source" position={Position.Bottom} className={handle} />
    </div>
  );
}

export function ApprovalNode({ data, selected }: NodeProps<WorkflowNodeData>) {
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className={handle} />
      <NodeChrome color="text-amber-600" label="Approval" selected={!!selected}>
        {nodeTitle(data)}
      </NodeChrome>
      <Handle type="source" position={Position.Bottom} className={handle} />
    </div>
  );
}

export function AutomatedNode({ data, selected }: NodeProps<WorkflowNodeData>) {
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className={handle} />
      <NodeChrome color="text-violet-600" label="Automated" selected={!!selected}>
        {nodeTitle(data)}
      </NodeChrome>
      <Handle type="source" position={Position.Bottom} className={handle} />
    </div>
  );
}

/** End: only incoming */
export function EndNode({ data, selected }: NodeProps<WorkflowNodeData>) {
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className={handle} />
      <NodeChrome color="text-rose-600" label="End" selected={!!selected}>
        {nodeTitle(data)}
      </NodeChrome>
    </div>
  );
}

/** Passed to React Flow's `nodeTypes` prop — keys match `node.type`. */
export const workflowNodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};
