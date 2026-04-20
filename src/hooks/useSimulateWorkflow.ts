import { useCallback, useState } from 'react';
import type { SerializableWorkflow, SimulationStep } from '../types';
import { mockWorkflowApi } from '../services';

type SimState =
  | { status: 'idle' }
  | { status: 'running' }
  | { status: 'done'; steps: SimulationStep[] }
  | { status: 'error'; message: string };

/** Encapsulates POST /simulate — UI stays thin. */
export function useSimulateWorkflow() {
  const [state, setState] = useState<SimState>({ status: 'idle' });

  const run = useCallback(async (workflow: SerializableWorkflow) => {
    setState({ status: 'running' });
    try {
      const steps = await mockWorkflowApi.simulate(workflow);
      setState({ status: 'done', steps });
    } catch {
      setState({ status: 'error', message: 'Simulation failed' });
    }
  }, []);

  const reset = useCallback(() => setState({ status: 'idle' }), []);

  return { state, run, reset };
}
