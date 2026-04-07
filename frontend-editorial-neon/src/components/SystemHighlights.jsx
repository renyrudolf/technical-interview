import GlassCard from './GlassCard';

export default function SystemHighlights({ executions = [], isAdmin }) {
  const counts = executions.reduce(
    (acc, item) => {
      acc.total += 1;
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    },
    { total: 0, processing: 0, completed: 0, failed: 0, pending: 0, waiting: 0, cancelled: 0 }
  );

  const cards = [
    { label: 'Total runs', value: counts.total },
    { label: 'In motion', value: counts.processing + counts.pending + counts.waiting },
    { label: 'Completed', value: counts.completed },
    { label: 'Failed', value: counts.failed }
  ];

  return (
    <div className="highlight-grid">
      {cards.map((card) => (
        <GlassCard className="mini-card" key={card.label}>
          <p className="eyebrow">{card.label}</p>
          <h3>{card.value}</h3>
          <span>{isAdmin ? 'Global view' : 'Your view only'}</span>
        </GlassCard>
      ))}
    </div>
  );
}
