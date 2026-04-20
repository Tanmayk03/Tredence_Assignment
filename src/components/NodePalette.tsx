import type { DragEvent } from 'react';
import type { WorkflowNodeKind } from '../types';

const palette: { type: WorkflowNodeKind; label: string; hint: string }[] = [
  { type: 'start', label: 'Start', hint: 'Workflow entry' },
  { type: 'task', label: 'Task', hint: 'Human work item' },
  { type: 'approval', label: 'Approval', hint: 'Sign-off step' },
  { type: 'automated', label: 'Automated', hint: 'System action' },
  { type: 'end', label: 'End', hint: 'Workflow exit' },
];

/** Draggable chips — data is read in WorkflowCanvas `onDrop`. */
export function NodePalette() {
  const onDragStart = (event: DragEvent<HTMLButtonElement>, nodeType: WorkflowNodeKind) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ type: nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="flex w-48 flex-col gap-2 border-r border-slate-200 bg-white p-3">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Nodes</h2>
      <p className="text-[11px] leading-snug text-slate-500">Drag onto the canvas.</p>
      <ul className="flex flex-col gap-2">
        {palette.map((item) => (
          <li key={item.type}>
            <button
              type="button"
              draggable
              onDragStart={(e) => onDragStart(e, item.type)}
              className="w-full cursor-grab rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-left text-sm text-slate-800 active:cursor-grabbing"
            >
              <div className="font-medium">{item.label}</div>
              <div className="text-[11px] text-slate-500">{item.hint}</div>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
