import { useEffect, useState } from 'react';
import type { AutomationDefinition } from '../types';
import { mockWorkflowApi } from '../services';

type Status = 'idle' | 'loading' | 'success' | 'error';

/** Loads automation definitions once — Automated node forms consume this. */
export function useAutomations() {
  const [status, setStatus] = useState<Status>('idle');
  const [automations, setAutomations] = useState<AutomationDefinition[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    mockWorkflowApi
      .getAutomations()
      .then((rows) => {
        if (!cancelled) {
          setAutomations(rows);
          setStatus('success');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Failed to load automations');
          setStatus('error');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { automations, status, error };
}
