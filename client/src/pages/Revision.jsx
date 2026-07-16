import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, CheckCircle, Clock, Brain, AlertCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { useDueRevisions, useReviewRevision } from '../hooks/useQueryHooks';
import { formatDate } from '../lib/utils';
import { ANIMATION, QUALITY_LABELS } from '../lib/constants';

export default function Revision() {
  const { data, isLoading } = useDueRevisions();
  const reviewMutation = useReviewRevision();

  const revisions = data?.data?.data || data?.data || [];

  const handleReview = (revisionId, quality) => {
    reviewMutation.mutate({ id: revisionId, quality });
  };

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Revision</h1>
        <p className="text-sm text-slate-400 mt-1">Spaced repetition review — retain what you learn</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card padding={false} hover={false} className="p-4 text-center">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-amber-500/10 mx-auto mb-2">
            <AlertCircle className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-xl font-bold text-slate-100">{revisions.length}</p>
          <p className="text-xs text-slate-500">Due Now</p>
        </Card>
        <Card padding={false} hover={false} className="p-4 text-center">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-500/10 mx-auto mb-2">
            <Brain className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-xl font-bold text-slate-100">—</p>
          <p className="text-xs text-slate-500">Reviewed Today</p>
        </Card>
        <Card padding={false} hover={false} className="p-4 text-center">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-500/10 mx-auto mb-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-xl font-bold text-slate-100">—</p>
          <p className="text-xs text-slate-500">Mastered</p>
        </Card>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}
        </div>
      ) : revisions.length === 0 ? (
        <EmptyState
          icon={RefreshCcw}
          title="All caught up!"
          description="No revisions due right now. Keep studying!"
        />
      ) : (
        <div className="space-y-4">
          {revisions.map((rev, index) => (
            <motion.div key={rev._id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.05 }}>
              <Card>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Brain className="w-4 h-4 text-indigo-400" />
                      <h3 className="font-semibold text-slate-100">{rev.topic?.name || 'Topic'}</h3>
                    </div>
                    <p className="text-xs text-slate-400 mb-2">{rev.subject?.name || 'Subject'}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Due: {formatDate(rev.nextReviewDate)}
                      </span>
                      <span>Interval: {rev.interval || 1}d</span>
                      <span>Ease: {rev.easeFactor?.toFixed(1) || '2.5'}</span>
                    </div>
                  </div>

                  {/* Quality Buttons */}
                  <div className="flex flex-wrap gap-1.5">
                    {[0, 1, 2, 3, 4, 5].map((q) => (
                      <button
                        key={q}
                        onClick={() => handleReview(rev._id, q)}
                        disabled={reviewMutation.isPending}
                        className={`px-2.5 py-1.5 rounded-lg text-[10px] font-medium transition-all ${
                          q <= 2
                            ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                            : q <= 3
                            ? 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                        } disabled:opacity-50`}
                        title={QUALITY_LABELS[q]}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Legend */}
      <Card hover={false} className="!bg-white/[0.02]">
        <h4 className="text-sm font-medium text-slate-300 mb-3">Quality Rating Guide</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {Object.entries(QUALITY_LABELS).map(([k, v]) => (
            <div key={k} className="flex items-center gap-2 text-xs">
              <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold ${
                Number(k) <= 2 ? 'bg-red-500/15 text-red-400' : Number(k) <= 3 ? 'bg-amber-500/15 text-amber-400' : 'bg-emerald-500/15 text-emerald-400'
              }`}>
                {k}
              </span>
              <span className="text-slate-400">{v}</span>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
