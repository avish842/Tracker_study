import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Lock, CheckCircle, Star } from 'lucide-react';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { useUserAchievements } from '../hooks/useQueryHooks';
import { ANIMATION } from '../lib/constants';

const tierColors = {
  bronze: { bg: 'bg-amber-700/20', text: 'text-amber-600', border: 'border-amber-700/30' },
  silver: { bg: 'bg-slate-400/20', text: 'text-slate-300', border: 'border-slate-400/30' },
  gold: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' },
  platinum: { bg: 'bg-cyan-400/20', text: 'text-cyan-300', border: 'border-cyan-400/30' },
};

// Static badges for display even if API is empty
const defaultBadges = [
  { id: 1, name: 'First Steps', description: 'Complete your first study session', icon: '🎯', tier: 'bronze', earned: false },
  { id: 2, name: 'Knowledge Seeker', description: 'Study for 10 hours total', icon: '📚', tier: 'bronze', earned: false },
  { id: 3, name: 'Consistent Learner', description: 'Maintain a 7-day streak', icon: '🔥', tier: 'silver', earned: false },
  { id: 4, name: 'Note Taker', description: 'Create 10 study notes', icon: '📝', tier: 'bronze', earned: false },
  { id: 5, name: 'Goal Crusher', description: 'Complete 5 goals', icon: '💪', tier: 'silver', earned: false },
  { id: 6, name: 'Night Owl', description: 'Study after midnight', icon: '🦉', tier: 'bronze', earned: false },
  { id: 7, name: 'Early Bird', description: 'Study before 7 AM', icon: '🌅', tier: 'bronze', earned: false },
  { id: 8, name: 'Marathon Runner', description: 'Complete a 4-hour study session', icon: '🏃', tier: 'gold', earned: false },
  { id: 9, name: 'Topic Master', description: 'Complete all subtopics in a topic', icon: '👑', tier: 'gold', earned: false },
  { id: 10, name: 'Speed Learner', description: 'Complete 5 topics in one day', icon: '⚡', tier: 'silver', earned: false },
  { id: 11, name: 'Scholar', description: 'Reach Level 10', icon: '🎓', tier: 'platinum', earned: false },
  { id: 12, name: 'Memory Master', description: 'Perfect recall on 20 revisions', icon: '🧠', tier: 'gold', earned: false },
];

export default function Achievements() {
  const { data, isLoading } = useUserAchievements();
  const earnedAchievements = data?.data?.data || data?.data || [];
  const earnedIds = new Set(earnedAchievements.map((a) => a.badge || a.name));

  const badges = defaultBadges.map((b) => ({
    ...b,
    earned: earnedIds.has(b.name) || earnedIds.has(b.id?.toString()),
  }));

  const earnedCount = badges.filter((b) => b.earned).length;

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Achievements</h1>
        <p className="text-sm text-slate-400 mt-1">Earn badges as you progress on your learning journey</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card padding={false} hover={false} className="p-4 text-center">
          <Trophy className="w-6 h-6 text-amber-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-slate-100">{earnedCount}</p>
          <p className="text-xs text-slate-500">Earned</p>
        </Card>
        <Card padding={false} hover={false} className="p-4 text-center">
          <Lock className="w-6 h-6 text-slate-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-slate-100">{badges.length - earnedCount}</p>
          <p className="text-xs text-slate-500">Locked</p>
        </Card>
        <Card padding={false} hover={false} className="p-4 text-center">
          <Star className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-slate-100">{Math.round((earnedCount / badges.length) * 100)}%</p>
          <p className="text-xs text-slate-500">Progress</p>
        </Card>
        <Card padding={false} hover={false} className="p-4 text-center">
          <CheckCircle className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
          <p className="text-2xl font-bold text-slate-100">{badges.length}</p>
          <p className="text-xs text-slate-500">Total</p>
        </Card>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {badges.map((badge, index) => {
            const tier = tierColors[badge.tier] || tierColors.bronze;
            return (
              <motion.div key={badge.id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.03 }}>
                <Card
                  className={`text-center relative overflow-hidden ${!badge.earned ? 'opacity-50' : ''}`}
                  hover={badge.earned}
                  glow={badge.earned && badge.tier === 'platinum'}
                >
                  {badge.earned && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    </div>
                  )}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3 ${tier.bg} border ${tier.border}`}>
                    {badge.earned ? badge.icon : <Lock className="w-6 h-6 text-slate-600" />}
                  </div>
                  <h3 className="font-semibold text-slate-100 text-sm mb-1">{badge.name}</h3>
                  <p className="text-[10px] text-slate-400 mb-2">{badge.description}</p>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider ${tier.bg} ${tier.text}`}>
                    {badge.tier}
                  </span>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
