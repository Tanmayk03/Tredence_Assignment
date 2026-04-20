import { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useAutomations } from '../hooks';
import type { AutomatedNodeData } from '../types';

type Props = {
  defaultValues: AutomatedNodeData;
  onCommit: (data: AutomatedNodeData) => void;
};

/**
 * Automated node: pick an action from GET /automations, then render
 * parameter inputs derived from the selected definition's `params` list.
 */
export function AutomatedNodeForm({ defaultValues, onCommit }: Props) {
  const { automations, status } = useAutomations();
  const { register, watch, control, setValue, getValues } = useForm<AutomatedNodeData>({
    defaultValues,
    mode: 'onChange',
  });

  const actionId = useWatch({ control, name: 'actionId' });
  const selected = automations.find((a) => a.id === actionId);

  useEffect(() => {
    if (!selected) return;
    const current = getValues('actionParams') ?? {};
    const next: Record<string, string> = {};
    for (const p of selected.params) {
      next[p] = current[p] ?? '';
    }
    setValue('actionParams', next);
  }, [actionId, selected, setValue, getValues]);

  useEffect(() => {
    const sub = watch((values) => onCommit(values as AutomatedNodeData));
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
        <span className="text-xs font-medium text-slate-600">Action</span>
        <select className="rounded border border-slate-300 px-2 py-1" {...register('actionId')}>
          <option value="">Select action…</option>
          {automations.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
        {status === 'loading' && (
          <span className="text-xs text-slate-500">Loading actions…</span>
        )}
      </label>

      {selected && selected.params.length > 0 && (
        <div className="space-y-2 rounded border border-slate-200 bg-slate-50 p-2">
          <div className="text-xs font-medium text-slate-600">Parameters</div>
          {selected.params.map((param) => (
            <label key={param} className="flex flex-col gap-1">
              <span className="text-xs capitalize text-slate-600">{param}</span>
              <Controller
                control={control}
                name={`actionParams.${param}`}
                render={({ field }) => (
                  <input className="rounded border border-slate-300 px-2 py-1" {...field} />
                )}
              />
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
