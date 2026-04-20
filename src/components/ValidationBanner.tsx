type Props = { issues: string[] };

/** Surfaces graph validation — simulation stays disabled when non-empty. */
export function ValidationBanner({ issues }: Props) {
  if (issues.length === 0) {
    return (
      <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
        Workflow structure looks valid.
      </div>
    );
  }
  return (
    <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
      <div className="mb-1 font-semibold">Fix before simulating:</div>
      <ul className="list-inside list-disc space-y-0.5">
        {issues.map((msg) => (
          <li key={msg}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}
