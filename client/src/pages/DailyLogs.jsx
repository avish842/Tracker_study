import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, BookOpen, CheckCircle, TrendingUp } from 'lucide-react';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import { useTodayActivity, useDailyActivity } from '../hooks/useQueryHooks';
import { formatDuration, formatDate } from '../lib/utils';
import { ANIMATION } from '../lib/constants';

export default function DailyLogs() {
  const { data: todayData, isLoading: todayLoading } = useTodayActivity();
  const { data: historyData, isLoading: historyLoading } = useDailyActivity({ limit: 14 });

  const today = todayData?.data?.data || todayData?.data || {};
  const history = historyData?.data?.data || historyData?.data || [];

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Daily Logs</h1>
        <p className="text-sm text-slate-400 mt-1">Track your daily study activity</p>
      </div>

      {/* Today's Summary */}
      <Card glow hover={false}>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl gradient-primary">
            <CalendarDays className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-100">Today</h2>
            <p className="text-xs text-slate-400">{formatDate(new Date())}</p>
          </div>
        </div>

        {todayLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <Clock className="w-4 h-4 text-indigo-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-slate-100">{formatDuration(today.totalMinutes || 0)}</p>
              <p className="text-[10px] text-slate-500">Study Time</p>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <BookOpen className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-slate-100">{today.sessionsCount || 0}</p>
              <p className="text-[10px] text-slate-500">Sessions</p>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <CheckCircle className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-slate-100">{today.topicsCompleted || 0}</p>
              <p className="text-[10px] text-slate-500">Topics Done</p>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-3 text-center">
              <TrendingUp className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-slate-100">{today.xpEarned || 0}</p>
              <p className="text-[10px] text-slate-500">XP Earned</p>
            </div>
          </div>
        )}

        {today.goalProgress !== undefined && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-400">Daily Goal Progress</span>
              <span className="text-indigo-400 font-medium">{Math.round(today.goalProgress || 0)}%</span>
            </div>
            <ProgressBar value={today.goalProgress || 0} />
          </div>
        )}
      </Card>

      {/* History */}
      <div>
        <h2 className="text-lg font-semibold text-slate-100 mb-4">Recent Days</h2>
        {historyLoading ? (
          <div className="space-y-3">
            {[...Array(7)].map((_, i) => <Skeleton key={i} className="h-16 rounded-2xl" />)}
          </div>
        ) : history.length === 0 ? (
          <EmptyState icon={CalendarDays} title="No activity yet" description="Start studying to see your daily logs!" />
        ) : (
          <div className="space-y-3">
            {history.map((day, index) => (
              <motion.div key={day._id || index} {...ANIMATION.staggerItem} transition={{ delay: index * 0.03 }}>
                <Card hover className="!p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 text-center shrink-0">
                      <p className="text-xs text-slate-500">{new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}</p>
                      <p className="text-lg font-bold text-slate-100">{new Date(day.date).getDate()}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDuration(day.totalMinutes || 0)}</span>
                        <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{day.sessionsCount || 0} sessions</span>
                        <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" />{day.xpEarned || 0} XP</span>
                      </div>
                    </div>
                    {day.totalMinutes > 0 && (
                      <div className="w-16 shrink-0">
                        <ProgressBar value={Math.min(((day.totalMinutes || 0) / 120) * 100, 100)} size="sm" />
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
