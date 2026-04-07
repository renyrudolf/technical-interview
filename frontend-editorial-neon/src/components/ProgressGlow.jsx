export default function ProgressGlow({ progress = 0 }) {
  return (
    <div className="progress-shell" aria-label={`Progress ${progress}%`}>
      <div className="progress-bar" style={{ width: `${Math.max(0, Math.min(progress, 100))}%` }} />
      <span className="progress-text">{progress}%</span>
    </div>
  );
}
