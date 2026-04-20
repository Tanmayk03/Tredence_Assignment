import { useCallback } from 'react';
import { useWorkflowStore } from '../store/workflowStore';
import { NodeConfigFormRouter } from '../forms';
import type { WorkflowNodeData } from '../types';

/** Right drawer: React Hook Form per node kind, bound to Zustand. */
export function ConfigSidePanel() {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const nodes = useWorkflowStore((s) => s.nodes);
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const removeNode = useWorkflowStore((s) => s.removeNode);

  const selected = nodes.find((n) => n.id === selectedNodeId);

  const onUpdate = useCallback(
    (id: string, data: WorkflowNodeData) => {
      updateNodeData(id, data);
    },
    [updateNodeData],
  );

  return (
    <aside className="flex w-80 flex-col border-l border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-3 py-2">
        <h2 className="text-sm font-semibold text-slate-800">Node configuration</h2>
        <p className="text-[11px] text-slate-500">Select a node on the canvas.</p>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        {!selected && <p className="text-sm text-slate-500">No selection.</p>}
        {selected && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase text-slate-500">{selected.type}</span>
              <button
                type="button"
                className="text-xs text-rose-600 hover:underline"
                onClick={() => removeNode(selected.id)}
              >
                Delete node
              </button>
            </div>
            <NodeConfigFormRouter node={selected} onUpdate={onUpdate} />
          </div>
        )}
      </div>
    </aside>
  );
}
