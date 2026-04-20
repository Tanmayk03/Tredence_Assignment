import { useCallback } from 'react';
import type { WorkflowNode, WorkflowNodeData } from '../types';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedNodeForm } from './AutomatedNodeForm';
import { EndNodeForm } from './EndNodeForm';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';

type Props = {
  node: WorkflowNode;
  onUpdate: (id: string, data: WorkflowNodeData) => void;
};

/** Dispatches to the correct RHF form based on `node.data.kind`. */
export function NodeConfigFormRouter({ node, onUpdate }: Props) {
  const commit = useCallback(
    (data: WorkflowNodeData) => {
      onUpdate(node.id, data);
    },
    [node.id, onUpdate],
  );

  switch (node.data.kind) {
    case 'start':
      return <StartNodeForm key={node.id} defaultValues={node.data} onCommit={commit} />;
    case 'task':
      return <TaskNodeForm key={node.id} defaultValues={node.data} onCommit={commit} />;
    case 'approval':
      return <ApprovalNodeForm key={node.id} defaultValues={node.data} onCommit={commit} />;
    case 'automated':
      return <AutomatedNodeForm key={node.id} defaultValues={node.data} onCommit={commit} />;
    case 'end':
      return <EndNodeForm key={node.id} defaultValues={node.data} onCommit={commit} />;
    default:
      return null;
  }
}
