import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { EndNodeData } from '../types';

type Props = {
  defaultValues: EndNodeData;
  onCommit: (data: EndNodeData) => void;
};

export function EndNodeForm({ defaultValues, onCommit }: Props) {
  const { register, watch } = useForm<EndNodeData>({
    defaultValues,
    mode: 'onChange',
  });

  useEffect(() => {
    const sub = watch((values) => onCommit(values as EndNodeData));
    return () => sub.unsubscribe();
  }, [watch, onCommit]);

  return (
    <div className="flex flex-col gap-3 text-sm">
      <input type="hidden" {...register('kind')} />
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Message</span>
        <textarea className="min-h-[80px] rounded border border-slate-300 px-2 py-1" {...register('message')} />
      </label>
      <label className="flex items-center gap-2 text-slate-700">
        <input type="checkbox" {...register('summary')} />
        <span className="text-xs font-medium">Include summary</span>
      </label>
    </div>
  );
}
