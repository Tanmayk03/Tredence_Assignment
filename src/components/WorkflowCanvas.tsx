import { useCallback, type DragEvent } from 'react';
import ReactFlow, {
  Background,
  ConnectionMode,
  Controls,
  ReactFlowProvider,
  useReactFlow,
} from 'reactflow';
import { useWorkflowStore } from '../store/workflowStore';
import { workflowNodeTypes } from '../nodes/workflowNodeTypes';
import type { WorkflowNodeKind } from '../types';

/**
 * Inner canvas: wires React Flow events to Zustand.
 * `screenToFlowPosition` converts drag-drop screen coords to flow space.
 */
function WorkflowCanvasInner() {
  const reactFlow = useReactFlow();
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const onNodesChange = useWorkflowStore((s) => s.onNodesChange);
  const onEdgesChange = useWorkflowStore((s) => s.onEdgesChange);
  const onConnect = useWorkflowStore((s) => s.onConnect);
  const addWorkflowNode = useWorkflowStore((s) => s.addWorkflowNode);
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);
  const onDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      const raw = e.dataTransfer.getData('application/reactflow');
      if (!raw) return;
      let payload: { type: WorkflowNodeKind };
      try {
        payload = JSON.parse(raw) as { type: WorkflowNodeKind };
      } catch {
        return;
      }
      const position = reactFlow.screenToFlowPosition({
        x: e.clientX,
        y: e.clientY,
      });
      addWorkflowNode(payload.type, position);
    },
    [addWorkflowNode, reactFlow],
  );

  return (
    <div className="h-full w-full" onDrop={onDrop} onDragOver={onDragOver}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        connectionMode={ConnectionMode.Loose}
        nodeTypes={workflowNodeTypes}
        onSelectionChange={({ nodes: selected }) => {
          setSelectedNodeId(selected[0]?.id ?? null);
        }}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={16} size={1} />
        <Controls />
      </ReactFlow>
    </div>
  );
}

/** Provider is required for `useReactFlow` in the inner component. */
export function WorkflowCanvas() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner />
    </ReactFlowProvider>
  );
}
