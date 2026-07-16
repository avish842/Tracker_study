import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Target, CheckCircle, Clock, TrendingUp, Edit3, Trash2, Flag } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import { useGoals, useCreateGoal, useUpdateGoal, useDeleteGoal } from '../hooks/useQueryHooks';
import { formatDate } from '../lib/utils';
import { ANIMATION, GOAL_STATUS } from '../lib/constants';

const statusConfig = {
  active: { label: 'Active', color: 'bg-indigo-500/15 text-indigo-400', icon: TrendingUp },
  completed: { label: 'Completed', color: 'bg-emerald-500/15 text-emerald-400', icon: CheckCircle },
  failed: { label: 'Failed', color: 'bg-red-500/15 text-red-400', icon: Flag },
};

export default function Goals() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({ title: '', description: '', type: 'daily', targetValue: '', unit: 'minutes', deadline: '' });

  const { data, isLoading } = useGoals();
  const createMutation = useCreateGoal();
  const updateMutation = useUpdateGoal();
  const deleteMutation = useDeleteGoal();

  const allGoals = data?.data?.data || data?.data || [];
  const goals = filter === 'all' ? allGoals : allGoals.filter((g) => g.status === filter);

  const openCreate = () => {
    setEditItem(null);
    setForm({ title: '', description: '', type: 'daily', targetValue: '', unit: 'minutes', deadline: '' });
    setShowModal(true);
  };

  const openEdit = (goal) => {
    setEditItem(goal);
    setForm({
      title: goal.title,
      description: goal.description || '',
      type: goal.type || 'daily',
      targetValue: goal.targetValue || '',
      unit: goal.unit || 'minutes',
      deadline: goal.deadline ? goal.deadline.slice(0, 10) : '',
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, targetValue: Number(form.targetValue) };
    if (editItem) {
      updateMutation.mutate({ id: editItem._id, ...payload }, { onSuccess: () => setShowModal(false) });
    } else {
      createMutation.mutate(payload, { onSuccess: () => setShowModal(false) });
    }
  };

  const activeCount = allGoals.filter((g) => g.status === 'active').length;
  const completedCount = allGoals.filter((g) => g.status === 'completed').length;

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Goals</h1>
          <p className="text-sm text-slate-400 mt-1">Set targets and track your achievement</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>New Goal</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card padding={false} hover={false} className="p-4 text-center">
          <p className="text-2xl font-bold text-slate-100">{allGoals.length}</p>
          <p className="text-xs text-slate-500">Total Goals</p>
        </Card>
        <Card padding={false} hover={false} className="p-4 text-center">
          <p className="text-2xl font-bold text-indigo-400">{activeCount}</p>
          <p className="text-xs text-slate-500">Active</p>
        </Card>
        <Card padding={false} hover={false} className="p-4 text-center">
          <p className="text-2xl font-bold text-emerald-400">{completedCount}</p>
          <p className="text-xs text-slate-500">Completed</p>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {['all', 'active', 'completed', 'failed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
              filter === f ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}
        </div>
      ) : goals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="No goals"
          description={filter === 'all' ? 'Create your first goal to start tracking.' : `No ${filter} goals.`}
          action={filter === 'all' ? <Button icon={Plus} onClick={openCreate}>Create Goal</Button> : null}
        />
      ) : (
        <div className="space-y-3">
          {goals.map((goal, index) => {
            const progress = goal.targetValue ? Math.min(((goal.currentValue || 0) / goal.targetValue) * 100, 100) : 0;
            const status = statusConfig[goal.status] || statusConfig.active;
            const StatusIcon = status.icon;
            return (
              <motion.div key={goal._id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.04 }}>
                <Card className="group" hover>
                  <div className="flex items-start gap-4">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${status.color}`}>
                      <StatusIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-semibold text-slate-100">{goal.title}</h3>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2">
                          <button onClick={() => openEdit(goal)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => { if (confirm('Delete?')) deleteMutation.mutate(goal._id); }} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      {goal.description && <p className="text-xs text-slate-400 mb-3">{goal.description}</p>}
                      <ProgressBar value={progress} size="sm" className="mb-2" />
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>{goal.currentValue || 0} / {goal.targetValue} {goal.unit}</span>
                        <span className="capitalize">{goal.type}</span>
                        {goal.deadline && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDate(goal.deadline)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editItem ? 'Edit Goal' : 'New Goal'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Study 2 hours daily" required />
          <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Optional description" />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
              options={[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }, { value: 'monthly', label: 'Monthly' }, { value: 'custom', label: 'Custom' }]}
            />
            <Select label="Unit" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
              options={[{ value: 'minutes', label: 'Minutes' }, { value: 'hours', label: 'Hours' }, { value: 'topics', label: 'Topics' }, { value: 'sessions', label: 'Sessions' }]}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Target Value" type="number" value={form.targetValue} onChange={(e) => setForm({ ...form, targetValue: e.target.value })} placeholder="e.g. 120" required />
            <Input label="Deadline" type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button type="submit" isLoading={createMutation.isPending || updateMutation.isPending} className="flex-1">
              {editItem ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
