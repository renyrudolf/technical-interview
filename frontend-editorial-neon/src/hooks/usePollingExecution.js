import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchExecutionById } from '../api/executions';

const FINAL_STATES = new Set(['completed', 'failed', 'cancelled']);

export default function usePollingExecution({ token, executionId, intervalMs = 2000, enabled = true }) {
  const [execution, setExecution] = useState(null);
  const [loading, setLoading] = useState(Boolean(enabled && executionId));
  const [error, setError] = useState('');
  const timerRef = useRef(null);

  const stopPolling = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const loadExecution = useCallback(async () => {
    if (!token || !executionId) return;

    try {
      const data = await fetchExecutionById(token, executionId);
      setExecution(data);
      setError('');
      setLoading(false);

      if (FINAL_STATES.has(data.status)) {
        stopPolling();
      }
    } catch (err) {
      setError(err.message || 'Failed to refresh execution');
      setLoading(false);
      stopPolling();
    }
  }, [executionId, stopPolling, token]);

  useEffect(() => {
    if (!enabled || !token || !executionId) {
      stopPolling();
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    loadExecution();

    timerRef.current = setInterval(loadExecution, intervalMs);

    return () => stopPolling();
  }, [enabled, executionId, intervalMs, loadExecution, stopPolling, token]);

  return {
    execution,
    loading,
    error,
    refresh: loadExecution,
    stopPolling
  };
}
