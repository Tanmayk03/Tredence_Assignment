import { useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import type { TaskNodeData } from '../types';

type Props = {
  defaultValues: TaskNodeData;
  onCommit: (data: TaskNodeData) => void;
};

/** Task node: required title, scheduling fields, custom key/values. */
export function TaskNodeForm({ defaultValues, onCommit }: Props) {
  const { register, control, watch, formState } = useForm<TaskNodeData>({
    defaultValues,
    mode: 'onChange',
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customFields',
  });

  useEffect(() => {
    const sub = watch((values) => onCommit(values as TaskNodeData));
    return () => sub.unsubscribe();
  }, [watch, onCommit]);

  return (
    <div className="flex flex-col gap-3 text-sm">
      <input type="hidden" {...register('kind')} />
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Title *</span>
        <input
          className="rounded border border-slate-300 px-2 py-1"
          {...register('title', { required: true })}
        />
        {formState.errors.title && (
          <span className="text-xs text-rose-600">Title is required</span>
        )}
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Description</span>
        <textarea
          className="min-h-[72px] rounded border border-slate-300 px-2 py-1"
          {...register('description')}
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Assignee</span>
        <input
          className="rounded border border-slate-300 px-2 py-1"
          {...register('assignee')}
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Due date</span>
        <input type="date" className="rounded border border-slate-300 px-2 py-1" {...register('dueDate')} />
      </label>

      <div>
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600">Custom fields</span>
          <button
            type="button"
            className="text-xs text-sky-600 hover:underline"
            onClick={() => append({ key: '', value: '' })}
          >
            + Add field
          </button>
        </div>
        <ul className="space-y-2">
          {fields.map((field, index) => (
            <li key={field.id} className="flex gap-2">
              <input
                className="w-1/2 rounded border border-slate-300 px-2 py-1"
                placeholder="Name"
                {...register(`customFields.${index}.key`)}
              />
              <input
                className="w-1/2 rounded border border-slate-300 px-2 py-1"
                placeholder="Value"
                {...register(`customFields.${index}.value`)}
              />
              <button type="button" className="text-xs text-rose-600" onClick={() => remove(index)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
