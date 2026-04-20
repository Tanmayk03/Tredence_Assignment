import { useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import type { StartNodeData } from '../types';

type Props = {
  defaultValues: StartNodeData;
  onCommit: (data: StartNodeData) => void;
};

/** Start node: title + repeating metadata key/values (react-hook-form + field array). */
export function StartNodeForm({ defaultValues, onCommit }: Props) {
  const { register, control, watch } = useForm<StartNodeData>({
    defaultValues,
    mode: 'onChange',
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'metadata',
  });

  useEffect(() => {
    const sub = watch((values) => onCommit(values as StartNodeData));
    return () => sub.unsubscribe();
  }, [watch, onCommit]);

  return (
    <div className="flex flex-col gap-3 text-sm">
      <input type="hidden" {...register('kind')} />
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-600">Title</span>
        <input
          className="rounded border border-slate-300 px-2 py-1"
          {...register('title')}
        />
      </label>

      <div>
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600">Metadata</span>
          <button
            type="button"
            className="text-xs text-sky-600 hover:underline"
            onClick={() => append({ key: '', value: '' })}
          >
            + Add row
          </button>
        </div>
        <ul className="space-y-2">
          {fields.map((field, index) => (
            <li key={field.id} className="flex gap-2">
              <input
                className="w-1/2 rounded border border-slate-300 px-2 py-1"
                placeholder="Key"
                {...register(`metadata.${index}.key`)}
              />
              <input
                className="w-1/2 rounded border border-slate-300 px-2 py-1"
                placeholder="Value"
                {...register(`metadata.${index}.value`)}
              />
              <button
                type="button"
                className="text-xs text-rose-600"
                onClick={() => remove(index)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
