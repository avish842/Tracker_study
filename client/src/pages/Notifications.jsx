import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Check, CheckCheck, Trash2, Trophy, Target, RefreshCcw, Flame, AlertCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { useNotifications, useMarkAsRead, useMarkAllAsRead } from '../hooks/useQueryHooks';
import { formatRelativeTime } from '../lib/utils';
import { ANIMATION } from '../lib/constants';

const typeIcons = {
  achievement: { icon: Trophy, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  reminder: { icon: AlertCircle, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  goal: { icon: Target, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
  revision: { icon: RefreshCcw, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  streak: { icon: Flame, color: 'text-rose-400', bg: 'bg-rose-500/10' },
};

export default function Notifications() {
  const { data, isLoading } = useNotifications();
  const markRead = useMarkAsRead();
  const markAllRead = useMarkAllAsRead();

  const notifications = data?.data?.data || data?.data || [];
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6 max-w-2xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Notifications</h1>
          <p className="text-sm text-slate-400 mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button
            variant="secondary"
            size="sm"
            icon={CheckCheck}
            onClick={() => markAllRead.mutate()}
            isLoading={markAllRead.isPending}
          >
            Mark All Read
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}
        </div>
      ) : notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications"
          description="You'll see notifications here when something important happens."
        />
      ) : (
        <div className="space-y-2">
          {notifications.map((notif, index) => {
            const cfg = typeIcons[notif.type] || typeIcons.reminder;
            const Icon = cfg.icon;
            return (
              <motion.div key={notif._id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.03 }}>
                <Card
                  className={`!p-4 ${!notif.isRead ? 'border-l-2 border-l-indigo-500' : ''}`}
                  hover
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${cfg.bg}`}>
                      <Icon className={`w-4 h-4 ${cfg.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-sm font-medium ${!notif.isRead ? 'text-slate-100' : 'text-slate-300'}`}>
                        {notif.title || notif.message}
                      </h4>
                      {notif.body && <p className="text-xs text-slate-400 mt-0.5">{notif.body}</p>}
                      <p className="text-[10px] text-slate-500 mt-1">
                        {formatRelativeTime(notif.createdAt)}
                      </p>
                    </div>
                    {!notif.isRead && (
                      <button
                        onClick={() => markRead.mutate(notif._id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors shrink-0"
                        title="Mark as read"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
