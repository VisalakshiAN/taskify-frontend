// components/StatusBadge.jsx
const classMap = {
  'Pending':     'pending',
  'In Progress': 'in-progress',
  'Completed':   'completed',
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${classMap[status] || 'pending'}`}>{status}</span>;
}
