import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Flame, Target, TrendingUp, BookOpen, FileText, Trophy, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Heatmap from '../components/Heatmap';
import Skeleton from '../components/ui/Skeleton';
import useAuthStore from '../store/authStore';
import { useDashboardStats, useRecentActivity, useUpcomingDeadlines, useStudyHoursChart, useHeatmapData } from '../hooks/useQueryHooks';
import { formatDuration, formatRelativeTime, getGreeting, xpProgress, calculateLevel, xpForNextLevel } from '../lib/utils';
import { ANIMATION, CHART_COLORS } from '../lib/constants';

const chartTooltipStyle = {
  contentStyle: {
    background: 'rgba(15, 23, 42, 0.95)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#f1f5f9',
    fontSize: '12px',
  },
};

// Fallback mock data when API isn't available
const fallbackChart = [
  { name: 'Mon', hours: 2 }, { name: 'Tue', hours: 3.5 }, { name: 'Wed', hours: 1.5 },
  { name: 'Thu', hours: 4 }, { name: 'Fri', hours: 2.5 }, { name: 'Sat', hours: 5 }, { name: 'Sun', hours: 3 },
];
const fallbackPie = [
  { name: 'Programming', value: 45 }, { name: 'Math', value: 25 }, { name: 'Science', value: 20 }, { name: 'Other', value: 10 },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { data: statsData, isLoading: statsLoading } = useDashboardStats();
  const { data: activityData } = useRecentActivity();
  const { data: deadlinesData } = useUpcomingDeadlines();
  const { data: chartData } = useStudyHoursChart({ period: 'weekly' });
  const { data: heatmapData } = useHeatmapData();

  const stats = statsData?.data?.data || statsData?.data || {};
  const activities = activityData?.data?.data || activityData?.data || [];
  const deadlines = deadlinesData?.data?.data || deadlinesData?.data || [];
  const weeklyHours = chartData?.data?.data || chartData?.data || fallbackChart;
  const heatmap = heatmapData?.data?.data || heatmapData?.data || [];

  const level = calculateLevel(user?.xp || 0);
  const levelProgress = xpProgress(user?.xp || 0);

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 sm:text-3xl">
            {getGreeting()}, {user?.name?.split(' ')[0] || 'Scholar'}! 👋
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Here's what's happening with your studies today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">Level {level}</span>
            <div className="mt-1 h-2 w-24 overflow-hidden rounded-full bg-white/5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                initial={{ width: 0 }}
                animate={{ width: `${levelProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
            <span className="text-lg font-bold">{user?.currentStreak || 0}🔥</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Study Today', value: formatDuration(stats.studyMinutesToday || 0), icon: Clock, color: 'text-indigo-400', bg: 'bg-indigo-500/10', trend: stats.studyTrend },
          { label: 'Current Streak', value: `${stats.currentStreak || user?.currentStreak || 0}d`, icon: Flame, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'XP Earned', value: stats.xpToday || 0, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Due Revisions', value: stats.dueRevisions || 0, icon: AlertCircle, color: 'text-rose-400', bg: 'bg-rose-500/10' },
        ].map((stat, i) => (
          <motion.div key={i} {...ANIMATION.staggerItem} transition={{ delay: i * 0.08 }}>
            <Card className="!p-5" hover>
              <div className="flex items-center gap-3 mb-3">
                <div className={`flex items-center justify-center w-9 h-9 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Study Overview</CardTitle>
            <button onClick={() => navigate('/analytics')} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
              View All →
            </button>
          </CardHeader>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyHours} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip {...chartTooltipStyle} />
                <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {(activities.length > 0 ? activities.slice(0, 5) : [
              { title: 'Start studying to see activity', time: '', icon: '📚', color: 'bg-indigo-500/10 text-indigo-400' },
            ]).map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${activity.color || 'bg-indigo-500/10'}`}>
                  <span className="text-sm">{activity.icon || '✨'}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">{activity.title || activity.message}</p>
                  <p className="text-[10px] text-slate-500">{activity.time || formatRelativeTime(activity.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Heatmap + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle>Study Heatmap</CardTitle>
            <span className="text-xs text-slate-500">Last 180 days</span>
          </CardHeader>
          <Heatmap data={heatmap} days={180} />
        </Card>

        {/* Quick Actions + Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
          </CardHeader>
          {deadlines.length === 0 ? (
            <div className="py-6 text-center">
              <Calendar className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm text-slate-500">No upcoming deadlines</p>
            </div>
          ) : (
            <div className="space-y-3">
              {deadlines.slice(0, 5).map((d, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                  <span className="flex-1 text-slate-200 truncate">{d.title || d.name}</span>
                  <span className="text-xs text-slate-500 shrink-0">{formatRelativeTime(d.deadline || d.date)}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
            <Button variant="secondary" size="sm" icon={BookOpen} onClick={() => navigate('/subjects')}>Subjects</Button>
            <Button variant="secondary" size="sm" icon={Target} onClick={() => navigate('/goals')}>Goals</Button>
            <Button variant="secondary" size="sm" icon={FileText} onClick={() => navigate('/notes')}>Notes</Button>
            <Button variant="secondary" size="sm" icon={Trophy} onClick={() => navigate('/achievements')}>Badges</Button>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

export default Dashboard;
