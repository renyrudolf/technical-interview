import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, ShieldCheck, Waves } from 'lucide-react';
import AppShell from '../components/AppShell';
import ExecutionForm from '../components/ExecutionForm';
import ExecutionList from '../components/ExecutionList';
import SystemHighlights from '../components/SystemHighlights';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';
import {
  cancelExecutionRequest,
  createExecution,
  fetchExecutions,
  retryExecutionRequest
} from '../api/executions';

export default function DashboardPage() {
  const { token, user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [executions, setExecutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [submitBusy, setSubmitBusy] = useState(false);
  const [controlBusyId, setControlBusyId] = useState('');

  async function loadExecutions(showSpinner = false) {
    if (showSpinner) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const data = await fetchExecutions(token);
      setExecutions(data);
      setError('');
    } catch (err) {
      setError(err.message || 'Unable to load executions');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadExecutions();
    const interval = setInterval(() => loadExecutions(true), 5000);
    return () => clearInterval(interval);
  }, []);

  async function handleCreate(payload) {
    setSubmitBusy(true);
    try {
      const data = await createExecution(token, payload);
      await loadExecutions(true);
      navigate(`/executions/${data.executionId}`);
    } finally {
      setSubmitBusy(false);
    }
  }

  async function handleRetry(id) {
    setControlBusyId(id);
    try {
      await retryExecutionRequest(token, id);
      await loadExecutions(true);
    } catch (err) {
      setError(err.message || 'Retry failed');
    } finally {
      setControlBusyId('');
    }
  }

  async function handleCancel(id) {
    setControlBusyId(id);
    try {
      await cancelExecutionRequest(token, id);
      await loadExecutions(true);
    } catch (err) {
      setError(err.message || 'Cancel failed');
    } finally {
      setControlBusyId('');
    }
  }

  const subtitle = useMemo(() => {
    if (isAdmin) {
      return 'Admin mode unlocked. You can view every execution and control failed or active flows.';
    }
    return 'User mode active. You only see your own executions and their live status.';
  }, [isAdmin]);

  return (
    <AppShell
      title="Execution Dashboard"
      subtitle={subtitle}
      actions={
        <div className="page-actions-inner">
          <button className="ghost-button" type="button" onClick={() => loadExecutions(true)} disabled={refreshing}>
            <RefreshCw size={15} className={refreshing ? 'spin' : ''} />
            {refreshing ? 'Refreshing…' : 'Refresh queue'}
          </button>
        </div>
      }
    >
      <SystemHighlights executions={executions} isAdmin={isAdmin} />

      <GlassCard className="panel-stack hero-strip">
        <div>
          <p className="eyebrow">Session pulse</p>
          <h2>{isAdmin ? 'Global command view' : 'Personal execution view'}</h2>
          <p className="subtle-copy">
            Signed in as <strong>{user?.username}</strong>. Your role decides what the backend returns and
            which actions this interface exposes.
          </p>
        </div>
        <div className="hero-strip-icons">
          <div className="info-pill">
            <Waves size={16} /> Polling active every 5s on dashboard
          </div>
          {isAdmin ? (
            <div className="info-pill admin-pill">
              <ShieldCheck size={16} /> Admin controls visible
            </div>
          ) : null}
        </div>
      </GlassCard>

      <div className="dashboard-layout">
        <ExecutionForm onCreate={handleCreate} isSubmitting={submitBusy} />
        <ExecutionList
          executions={executions}
          isAdmin={isAdmin}
          onRetry={handleRetry}
          onCancel={handleCancel}
          controlBusyId={controlBusyId}
          loading={loading}
          error={error}
        />
      </div>
    </AppShell>
  );
}
