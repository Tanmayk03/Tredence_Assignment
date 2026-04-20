import type { WorkflowNodeData, WorkflowNodeKind } from '../types';

export function createDefaultNodeData(kind: WorkflowNodeKind): WorkflowNodeData {
  switch (kind) {
    case 'start':
      return { kind: 'start', title: 'Start', metadata: [] };
    case 'task':
      return {
        kind: 'task',
        title: 'New task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: [],
      };
    case 'approval':
      return {
        kind: 'approval',
        title: 'Approval',
        approverRole: '',
        autoApproveThreshold: 0,
      };
    case 'automated':
      return {
        kind: 'automated',
        title: 'Automation',
        actionId: '',
        actionParams: {},
      };
    case 'end':
      return { kind: 'end', message: 'Done', summary: true };
    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
}
