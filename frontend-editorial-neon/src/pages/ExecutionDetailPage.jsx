import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, RefreshCcw, RotateCcw, SquareTerminal } from 'lucide-react';
import AppShell from '../components/AppShell';
import GlassCard from '../components/GlassCard';
import ProgressGlow from '../components/ProgressGlow';
import StatusBadge from '../components/StatusBadge';
import ExecutionHistory from '../components/ExecutionHistory';
import usePollingExecution from '../hooks/usePollingExecution';
import { useAuth } from '../context/AuthContext';
import { cancelExecutionRequest, retryExecutionRequest } from '../api/executions';

export default function ExecutionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, isAdmin } = useAuth();
  const { execution, loading, error, refresh } = usePollingExecution({
    token,
    executionId: id,
    intervalMs: 2000,
    enabled: true
  });
  const [controlBusy, setControlBusy] = useState(false);
  const [actionError, setActionError] = useState('');

  async function handleRetry() {
    setActionError('');
    setControlBusy(true);
    try {
      await retryExecutionRequest(token, id);
      await refresh();
    } catch (err) {
      setActionError(err.message || 'Retry failed');
    } finally {
      setControlBusy(false);
    }
  }

  async function handleCancel() {
    setActionError('');
    setControlBusy(true);
    try {
      await cancelExecutionRequest(token, id);
      await refresh();
    } catch (err) {
      setActionError(err.message || 'Cancel failed');
    } finally {
      setControlBusy(false);
    }
  }

  const canRetry = isAdmin && execution && ['failed', 'cancelled'].includes(execution.status);
  const canCancel = isAdmin && execution && ['pending', 'processing', 'waiting'].includes(execution.status);

  return (
    <AppShell
      title="Execution Detail"
      subtitle="This screen polls the backend every two seconds until the execution reaches a final state."
      actions={
        <div className="page-actions-inner">
          <button className="ghost-button" type="button" onClick={() => navigate(-1)}>
            <ArrowLeft size={15} /> Back
          </button>
          <button className="ghost-button" type="button" onClick={refresh}>
            <RefreshCcw size={15} /> Refresh now
          </button>
        </div>
      }
    >
      <div className="detail-layout">
        <GlassCard className="panel-stack detail-main">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Realtime status</p>
              <h2>{execution ? execution.id : id}</h2>
            </div>
            {execution ? <StatusBadge status={execution.status} /> : null}
          </div>

          {loading && !execution ? <p className="helper-copy">Fetching execution status…</p> : null}
          {error ? <p className="inline-error">{error}</p> : null}
          {actionError ? <p className="inline-error">{actionError}</p> : null}

          {execution ? (
            <>
              <div className="detail-grid">
                <div>
                  <span className="meta-label">Type</span>
                  <strong>{execution.type}</strong>
                </div>
                <div>
                  <span className="meta-label">Current step</span>
                  <strong>{execution.step}</strong>
                </div>
                <div>
                  <span className="meta-label">Requested by</span>
                  <strong>{execution.requestedBy.username}</strong>
                </div>
                <div>
                  <span className="meta-label">Role</span>
                  <strong>{execution.requestedBy.role}</strong>
                </div>
              </div>

              <ProgressGlow progress={execution.progress} />

              <div className="code-panels">
                <div>
                  <p className="eyebrow">Input payload</p>
                  <pre>{JSON.stringify(execution.payload, null, 2)}</pre>
                </div>
                <div>
                  <p className="eyebrow">Result</p>
                  <pre>{JSON.stringify(execution.result, null, 2)}</pre>
                </div>
              </div>

              {execution.error ? <p className="error-chip">{execution.error}</p> : null}

              <div className="execution-actions sticky-actions">
                <div className="info-pill">
                  <SquareTerminal size={15} /> Polling every 2 seconds
                </div>
                {canRetry ? (
                  <button className="ghost-button" type="button" disabled={controlBusy} onClick={handleRetry}>
                    <RotateCcw size={15} /> {controlBusy ? 'Retrying…' : 'Retry'}
                  </button>
                ) : null}
                {canCancel ? (
                  <button className="ghost-button warning" type="button" disabled={controlBusy} onClick={handleCancel}>
                    <SquareTerminal size={15} /> {controlBusy ? 'Cancelling…' : 'Cancel'}
                  </button>
                ) : null}
              </div>
            </>
          ) : null}
        </GlassCard>

        <ExecutionHistory history={execution?.history || []} />
      </div>
    </AppShell>
  );
}
