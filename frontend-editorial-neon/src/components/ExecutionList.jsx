import { Link } from 'react-router-dom';
import { Eye, RotateCcw, ShieldAlert, Square } from 'lucide-react';
import GlassCard from './GlassCard';
import StatusBadge from './StatusBadge';
import ProgressGlow from './ProgressGlow';

export default function ExecutionList({
  executions,
  isAdmin,
  onRetry,
  onCancel,
  controlBusyId,
  loading,
  error
}) {
  return (
    <GlassCard className="panel-stack">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Live queue</p>
          <h2>Execution stream</h2>
        </div>
        {isAdmin ? (
          <div className="icon-burst">
            <ShieldAlert size={18} />
          </div>
        ) : null}
      </div>

      {loading ? <p className="helper-copy">Loading executions…</p> : null}
      {error ? <p className="inline-error">{error}</p> : null}
      {!loading && !executions.length ? (
        <div className="empty-state">
          <h3>No executions yet</h3>
          <p>Create the first one from the launch panel and it will appear here instantly.</p>
        </div>
      ) : null}

      <div className="execution-list">
        {executions.map((item) => {
          const canRetry = isAdmin && ['failed', 'cancelled'].includes(item.status);
          const canCancel = isAdmin && ['pending', 'processing', 'waiting'].includes(item.status);
          const isBusy = controlBusyId === item.id;

          return (
            <article className="execution-card" key={item.id}>
              <div className="execution-topline">
                <div>
                  <p className="execution-type">{item.type}</p>
                  <h3>{item.id.slice(0, 8)}…</h3>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="meta-grid">
                <div>
                  <span className="meta-label">Step</span>
                  <strong>{item.step}</strong>
                </div>
                <div>
                  <span className="meta-label">Requested by</span>
                  <strong>{item.username}</strong>
                </div>
              </div>

              <ProgressGlow progress={item.progress} />

              {item.error ? <p className="error-chip">{item.error}</p> : null}

              <div className="execution-actions">
                <Link className="ghost-button" to={`/executions/${item.id}`}>
                  <Eye size={15} /> Details
                </Link>
                {canRetry ? (
                  <button className="ghost-button" type="button" disabled={isBusy} onClick={() => onRetry(item.id)}>
                    <RotateCcw size={15} /> {isBusy ? 'Retrying…' : 'Retry'}
                  </button>
                ) : null}
                {canCancel ? (
                  <button className="ghost-button warning" type="button" disabled={isBusy} onClick={() => onCancel(item.id)}>
                    <Square size={15} /> {isBusy ? 'Cancelling…' : 'Cancel'}
                  </button>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </GlassCard>
  );
}
