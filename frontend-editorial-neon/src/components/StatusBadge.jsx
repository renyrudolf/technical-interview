const labels = {
  pending: 'Pending',
  processing: 'Processing',
  waiting: 'Waiting',
  completed: 'Completed',
  failed: 'Failed',
  cancelled: 'Cancelled'
};

export default function StatusBadge({ status }) {
  return <span className={`status-badge ${status}`}>{labels[status] || status}</span>;
}
