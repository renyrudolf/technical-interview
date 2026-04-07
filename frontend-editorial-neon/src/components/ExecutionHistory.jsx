import GlassCard from './GlassCard';
import StatusBadge from './StatusBadge';

export default function ExecutionHistory({ history = [] }) {
  return (
    <GlassCard className="panel-stack">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">State machine trail</p>
          <h2>Execution history</h2>
        </div>
      </div>

      <div className="history-list">
        {history.map((event, index) => (
          <div className="history-item" key={`${event.at}-${index}`}>
            <div className="history-dot" />
            <div>
              <div className="history-header">
                <StatusBadge status={event.status} />
                <strong>{event.step}</strong>
              </div>
              <p>{new Date(event.at).toLocaleString()}</p>
              <p>Progress: {event.progress}%</p>
              {event.error ? <p className="inline-error">{event.error}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
