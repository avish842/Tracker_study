import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Clock, Flame, Calendar } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import Heatmap from '../components/Heatmap';
import { useStudyAnalytics, useHeatmapData, useCategoryDistribution, useStreakData, useProductivityScore } from '../hooks/useQueryHooks';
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

// Mock data for initial render (replaced when API responds)
const mockWeekly = [
  { name: 'Mon', hours: 2.5 }, { name: 'Tue', hours: 3 }, { name: 'Wed', hours: 1.5 },
  { name: 'Thu', hours: 4 }, { name: 'Fri', hours: 2 }, { name: 'Sat', hours: 5 }, { name: 'Sun', hours: 3.5 },
];

const mockMonthly = [
  { name: 'W1', hours: 15 }, { name: 'W2', hours: 22 }, { name: 'W3', hours: 18 }, { name: 'W4', hours: 25 },
];

const mockCategories = [
  { name: 'Programming', value: 45 }, { name: 'Math', value: 25 },
  { name: 'Science', value: 15 }, { name: 'Languages', value: 15 },
];

export default function Analytics() {
  const [period, setPeriod] = useState('weekly');

  const { data: studyData } = useStudyAnalytics({ period });
  const { data: heatmapData } = useHeatmapData();
  const { data: categoryData } = useCategoryDistribution();
  const { data: streakData } = useStreakData();
  const { data: productivityData } = useProductivityScore();

  const weeklyData = studyData?.data?.data?.weekly || studyData?.data?.weekly || mockWeekly;
  const monthlyData = studyData?.data?.data?.monthly || studyData?.data?.monthly || mockMonthly;
  const chartData = period === 'weekly' ? weeklyData : monthlyData;
  const heatmap = heatmapData?.data?.data || heatmapData?.data || [];
  const categories = categoryData?.data?.data || categoryData?.data || mockCategories;
  const streak = streakData?.data?.data || streakData?.data || {};
  const productivity = productivityData?.data?.data || productivityData?.data || {};

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Analytics</h1>
        <p className="text-sm text-slate-400 mt-1">Insights into your study patterns and progress</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Hours', value: productivity.totalHours || '42h', icon: Clock, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Current Streak', value: `${streak.currentStreak || 7}d`, icon: Flame, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Longest Streak', value: `${streak.longestStreak || 14}d`, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Productivity', value: `${productivity.score || 78}%`, icon: BarChart3, color: 'text-violet-400', bg: 'bg-violet-500/10' },
        ].map((stat, i) => (
          <Card key={i} padding={false} hover={false} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`flex items-center justify-center w-9 h-9 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs text-slate-500">{stat.label}</p>
                <p className="text-lg font-bold text-slate-100">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Study Hours Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Study Hours</CardTitle>
          <div className="flex gap-2">
            {['weekly', 'monthly'].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors capitalize ${
                  period === p ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </CardHeader>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorStudy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip {...chartTooltipStyle} />
              <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorStudy)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Category Distribution + Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
          </CardHeader>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categories.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip {...chartTooltipStyle} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span className="text-xs text-slate-400">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle>Study Heatmap</CardTitle>
            <span className="text-xs text-slate-500">Last 365 days</span>
          </CardHeader>
          <Heatmap data={heatmap} days={365} />
        </Card>
      </div>

      {/* Bar Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Breakdown</CardTitle>
        </CardHeader>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip {...chartTooltipStyle} />
              <Bar dataKey="hours" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </motion.div>
  );
}
