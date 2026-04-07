export default function RoleBadge({ role }) {
  return <span className={`role-badge ${role === 'Admin' ? 'admin' : 'user'}`}>{role}</span>;
}
