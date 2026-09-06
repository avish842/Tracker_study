// Format date to display string
export const formatDate = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const formatDateInput = (date) => {
  if (!date) return '';
  return new Date(date).toISOString().split('T')[0];
};

export const formatTime = (minutes) => {
  if (!minutes) return '0m';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m > 0 ? m + 'm' : ''}` : `${m}m`;
};

export const getDifficultyColor = (diff) => {
  if (diff === 'Easy') return 'bg-success-50 text-success-600';
  if (diff === 'Medium') return 'bg-warning-50 text-warning-600';
  return 'bg-danger-50 text-danger-600';
};

export const getConfidenceColor = (c) => {
  if (c >= 4) return 'text-success-600';
  if (c === 3) return 'text-warning-600';
  return 'text-danger-600';
};

export const getStatusColor = (status) => {
  const map = {
    Wishlist: 'bg-slate-100 text-slate-600',
    Applied: 'bg-blue-50 text-blue-600',
    OA: 'bg-yellow-50 text-yellow-600',
    Interview: 'bg-purple-50 text-purple-600',
    HR: 'bg-indigo-50 text-indigo-600',
    Selected: 'bg-success-50 text-success-600',
    Rejected: 'bg-danger-50 text-danger-600',
  };
  return map[status] || 'bg-slate-100 text-slate-600';
};

export const daysFromNow = (date) => {
  if (!date) return null;
  const diff = Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff < 0) return `${Math.abs(diff)}d ago`;
  return `In ${diff}d`;
};

export const GATE_SUBJECTS = [
  'Engineering Mathematics', 'Discrete Mathematics', 'Digital Logic',
  'Computer Organization', 'Programming & Data Structures', 'Algorithms',
  'Operating System', 'DBMS', 'Computer Networks', 'Theory of Computation', 'Compiler Design',
];
