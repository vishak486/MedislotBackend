const StatusBadge = ({ status }: { status: string }) => (
  <span className={`status-badge status-${status.toLowerCase()}`}>{status}</span>
);

export default StatusBadge;