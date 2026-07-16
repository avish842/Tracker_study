import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Flame, Trophy, Star, TrendingUp, Edit3 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import ProgressBar from '../components/ui/ProgressBar';
import useAuthStore from '../store/authStore';
import { calculateLevel, xpProgress, xpForNextLevel, formatDate } from '../lib/utils';
import { ANIMATION } from '../lib/constants';

export default function Profile() {
  const { user } = useAuthStore();
  const level = calculateLevel(user?.xp || 0);
  const progress = xpProgress(user?.xp || 0);
  const nextLevelXp = xpForNextLevel(user?.xp || 0);

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-100">Profile</h1>
        <p className="text-sm text-slate-400 mt-1">Your learning profile</p>
      </div>

      {/* Profile Card */}
      <Card glow hover={false} className="text-center relative">
        <div className="absolute top-4 right-4">
          <Button variant="ghost" size="icon-sm"><Edit3 className="w-4 h-4" /></Button>
        </div>

        <Avatar
          src={user?.avatar}
          alt={user?.name}
          fallback={user?.name?.[0] || '?'}
          className="w-20 h-20 mx-auto mb-4 text-2xl ring-4 ring-indigo-500/30"
        />
        <h2 className="text-xl font-bold text-slate-100">{user?.name || 'Scholar'}</h2>
        <p className="text-sm text-slate-400 flex items-center justify-center gap-1 mt-1">
          <Mail className="w-3.5 h-3.5" />
          {user?.email || 'demo@novatrack.app'}
        </p>
        {user?.createdAt && (
          <p className="text-xs text-slate-500 mt-1 flex items-center justify-center gap-1">
            <Calendar className="w-3 h-3" />
            Joined {formatDate(user.createdAt)}
          </p>
        )}

        {/* Level Progress */}
        <div className="mt-6 p-4 rounded-xl bg-white/[0.03]">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-indigo-400 font-semibold">Level {level}</span>
            <span className="text-slate-400">{user?.xp || 0} / {nextLevelXp} XP</span>
          </div>
          <ProgressBar value={progress} size="lg" />
          <p className="text-[10px] text-slate-500 mt-2">{Math.round(nextLevelXp - (user?.xp || 0))} XP to next level</p>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Current Streak', value: `${user?.currentStreak || 0}d`, icon: Flame, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Longest Streak', value: `${user?.longestStreak || 0}d`, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Total XP', value: user?.xp || 0, icon: Star, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Achievements', value: user?.achievementsCount || 0, icon: Trophy, color: 'text-violet-400', bg: 'bg-violet-500/10' },
        ].map((stat, i) => (
          <Card key={i} padding={false} hover={false} className="p-4 text-center">
            <div className={`flex items-center justify-center w-9 h-9 rounded-lg mx-auto mb-2 ${stat.bg}`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <p className="text-lg font-bold text-slate-100">{stat.value}</p>
            <p className="text-[10px] text-slate-500">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Account Info */}
      <Card hover={false}>
        <h3 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-indigo-400" />
          Account Information
        </h3>
        <div className="space-y-3">
          {[
            { label: 'Name', value: user?.name || 'Demo User' },
            { label: 'Email', value: user?.email || 'demo@novatrack.app' },
            { label: 'Role', value: user?.role || 'user' },
            { label: 'Level', value: `Level ${level}` },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <span className="text-sm text-slate-400">{item.label}</span>
              <span className="text-sm font-medium text-slate-200 capitalize">{item.value}</span>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
