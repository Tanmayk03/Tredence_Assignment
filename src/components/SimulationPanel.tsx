import { useWorkflowStore } from '../store/workflowStore';
import { useSimulateWorkflow, useWorkflowValidation } from '../hooks';
import { serializeWorkflow } from '../utils/serializeWorkflow';
import { ValidationBanner } from './ValidationBanner';

/** Serializes canvas → POST /simulate (mock) → renders execution log. */
export function SimulationPanel() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const issues = useWorkflowValidation(nodes, edges);
  const { state, run, reset } = useSimulateWorkflow();

  const canRun = issues.length === 0 && nodes.length > 0;

  return (
    <section className="border-t border-slate-200 bg-slate-50 px-4 py-3">
      <div className="mx-auto flex max-w-6xl flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-slate-800">Simulation</h2>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!canRun || state.status === 'running'}
              onClick={() => run(serializeWorkflow(nodes, edges))}
              className="rounded-md bg-sky-600 px-3 py-1.5 text-xs font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {state.status === 'running' ? 'Running…' : 'Run simulation'}
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
            >
              Clear log
            </button>
          </div>
        </div>

        <ValidationBanner issues={issues} />

        {state.status === 'error' && (
          <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
            {state.message}
          </div>
        )}

        {state.status === 'done' && (
          <ol className="space-y-2 rounded-md border border-slate-200 bg-white p-3 text-sm">
            {state.steps.map((step) => (
              <li key={`${step.order}-${step.nodeId}`} className="flex gap-3 border-b border-slate-100 pb-2 last:border-0">
                <span className="font-mono text-xs text-slate-400">{step.order}</span>
                <div>
                  <div className="font-medium text-slate-800">
                    [{step.nodeType}] {step.title}
                  </div>
                  <div className="text-xs text-slate-600">{step.detail}</div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
