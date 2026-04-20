import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { ApprovalNodeData } from '../types';

type Props = {
  defaultValues: ApprovalNodeData;
  onCommit: (data: ApprovalNodeData) => void;
};

export function ApprovalNodeForm({ defaultValues, onCommit }: Props) {
  const { register, watch } = useForm<ApprovalNodeData>({
    defaultValues,
    mode: 'onChange',
  });

  useEffect(() => {
    const sub = watch((values) => onCommit(values as ApprovalNodeData));
    return () => sub.unsubscribe();
  }, [watch, onCommit]);

  return (
    <div className="flex flex-col gap-3 text-sm">
      <input type="hidden" {...register('kind')} />
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Title</span>
        <input className="rounded border border-slate-300 px-2 py-1" {...register('title')} />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Approver role</span>
        <input className="rounded border border-slate-300 px-2 py-1" {...register('approverRole')} />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Auto-approve threshold</span>
        <input
          type="number"
          step="0.01"
          className="rounded border border-slate-300 px-2 py-1"
          {...register('autoApproveThreshold', { valueAsNumber: true })}
        />
      </label>
    </div>
  );
}
