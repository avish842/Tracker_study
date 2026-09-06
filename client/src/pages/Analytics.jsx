import { useState, useEffect } from 'react';
import { dashboardApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { CardSkeleton } from '../components/ui/Skeleton';

const COLORS = ['#2563EB', '#16A34A', '#EA580C', '#DC2626', '#7C3AED', '#0891B2', '#D97706'];
const STATUS_COLORS = { Wishlist: '#94A3B8', Applied: '#3B82F6', OA: '#F59E0B', Interview: '#8B5CF6', HR: '#6366F1', Selected: '#16A34A', Rejected: '#EF4444' };

function ChartCard({ title, children }) {
  return (
    <div className="card">
      <h2 className="section-title mb-4">{title}</h2>
      {children}
    </div>
  );
}

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    dashboardApi.get().then(r => { setData(r.data); setLoading(false); })
      .catch(() => { addToast('Failed to load analytics', 'error'); setLoading(false); });
  }, []);

  if (loading) return (
    <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {[...Array(6)].map((_, i) => <CardSkeleton key={i} />)}
    </div>
  );

  const placementPieData = [
    { name: 'Wishlist', value: data?.placements?.total - data?.placements?.applied || 0 },
    { name: 'Applied', value: data?.placements?.applied || 0 },
    { name: 'OA', value: data?.placements?.oa || 0 },
    { name: 'Interview', value: data?.placements?.interview || 0 },
    { name: 'Offers', value: data?.placements?.offers || 0 },
  ].filter(d => d.value > 0);

  const progressData = [
    { name: 'Syllabus', value: data?.syllabusProgress || 0, fill: '#2563EB' },
    { name: 'Revision', value: data?.revisionProgress || 0, fill: '#16A34A' },
    { name: 'PYQ', value: data?.pyqProgress || 0, fill: '#EA580C' },
    { name: 'Mock', value: data?.mockProgress || 0, fill: '#7C3AED' },
    { name: 'Overall', value: data?.overallProgress || 0, fill: '#0891B2' },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6">
      <h1 className="page-title">Analytics</h1>

      {/* Study Hours Last 30 Days */}
      <ChartCard title="📚 Study Hours — Last 30 Days">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data?.studyLast30 || []}>
            <defs>
              <linearGradient id="studyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 9 }} tickFormatter={d => d.slice(5)} />
            <YAxis tick={{ fontSize: 9 }} />
            <Tooltip formatter={v => [`${v}h`, 'Hours']} labelFormatter={l => l} />
            <Area type="monotone" dataKey="hours" stroke="#2563EB" fill="url(#studyGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Subject Completion */}
        <ChartCard title="📖 Subject Completion">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data?.subjectCompletion || []} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 9 }} />
              <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 9 }} />
              <Tooltip formatter={v => `${v}%`} />
              <Bar dataKey="progress" fill="#2563EB" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Progress Overview */}
        <ChartCard title="🎯 Progress Overview">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
              <Tooltip formatter={v => `${v}%`} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {progressData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Placement Status Pie */}
      {placementPieData.length > 0 && (
        <ChartCard title="💼 Placement Pipeline">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={placementPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90}
                  dataKey="value" paddingAngle={3} label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                  {placementPieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
              {[
                { label: 'Total', val: data?.placements?.total || 0 },
                { label: 'Applied', val: data?.placements?.applied || 0 },
                { label: 'OA Done', val: data?.placements?.oa || 0 },
                { label: 'Interviews', val: data?.placements?.interview || 0 },
                { label: 'Offers', val: data?.placements?.offers || 0 },
              ].map(s => (
                <div key={s.label} className="bg-slate-50 rounded-xl p-3 text-center">
                  <div className="text-lg font-bold text-slate-800">{s.val}</div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      )}

      {/* Quick Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Study Streak', val: `${data?.streak || 0} days 🔥` },
          { label: 'Total Hours', val: `${data?.totalHours || 0}h` },
          { label: 'Days to GATE', val: data?.daysToGate || '—' },
          { label: 'Overall Progress', val: `${data?.overallProgress || 0}%` },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className="text-xl font-bold text-primary-600">{s.val}</div>
            <div className="text-xs text-slate-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
