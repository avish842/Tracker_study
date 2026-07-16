import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, BookOpen, Search, Clock, CheckCircle, Edit3, Trash2, BarChart3 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import { useSubjects, useCreateSubject, useUpdateSubject, useDeleteSubject } from '../hooks/useQueryHooks';
import { useCategories } from '../hooks/useQueryHooks';
import { formatDuration, getCategoryColor } from '../lib/utils';
import { ANIMATION } from '../lib/constants';

export default function Subjects() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', description: '', category: '', estimatedHours: '', priority: 'medium' });

  const { data, isLoading } = useSubjects();
  const { data: catData } = useCategories();
  const createMutation = useCreateSubject();
  const updateMutation = useUpdateSubject();
  const deleteMutation = useDeleteSubject();

  const subjects = (data?.data?.data || data?.data || []).filter((s) =>
    !search || s.name?.toLowerCase().includes(search.toLowerCase())
  );
  const categories = catData?.data?.data || catData?.data || [];

  const openCreate = () => {
    setEditItem(null);
    setForm({ name: '', description: '', category: '', estimatedHours: '', priority: 'medium' });
    setShowModal(true);
  };

  const openEdit = (e, sub) => {
    e.stopPropagation();
    setEditItem(sub);
    setForm({
      name: sub.name,
      description: sub.description || '',
      category: sub.category?._id || sub.category || '',
      estimatedHours: sub.estimatedHours || '',
      priority: sub.priority || 'medium',
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, estimatedHours: form.estimatedHours ? Number(form.estimatedHours) : undefined };
    if (editItem) {
      updateMutation.mutate({ id: editItem._id, ...payload }, { onSuccess: () => setShowModal(false) });
    } else {
      createMutation.mutate(payload, { onSuccess: () => setShowModal(false) });
    }
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (confirm('Delete this subject?')) deleteMutation.mutate(id);
  };

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Subjects</h1>
          <p className="text-sm text-slate-400 mt-1">Manage your study subjects and track progress</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>New Subject</Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search subjects..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-indigo-500/30"
        />
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-48 rounded-2xl" />)}
        </div>
      ) : subjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No subjects yet"
          description="Add your first subject to start tracking your study progress."
          action={<Button icon={Plus} onClick={openCreate}>Create Subject</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((sub, index) => {
            const color = getCategoryColor(index);
            const progress = sub.completionPercentage || sub.progress || 0;
            return (
              <motion.div key={sub._id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.04 }}>
                <Card
                  className="relative group cursor-pointer"
                  hover
                  onClick={() => navigate(`/subjects/${sub._id}`)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`px-2.5 py-1 rounded-lg text-xs font-medium ${color.bg} ${color.text}`}>
                      {sub.category?.name || 'Uncategorized'}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => openEdit(e, sub)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={(e) => handleDelete(e, sub._id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-semibold text-slate-100 mb-1 text-lg">{sub.name}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-4">{sub.description || 'No description'}</p>

                  <ProgressBar value={progress} className="mb-3" />

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      <span>{Math.round(progress)}% complete</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatDuration(sub.totalTimeSpent || 0)}</span>
                    </div>
                  </div>

                  {sub.topicCount > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2 text-xs text-slate-500">
                      <BarChart3 className="w-3 h-3" />
                      <span>{sub.topicCount} topics</span>
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editItem ? 'Edit Subject' : 'New Subject'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Data Structures" required />
          <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Brief description..." />
          <Select
            label="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            options={[{ value: '', label: 'Select category' }, ...categories.map((c) => ({ value: c._id, label: c.name }))]}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Estimated Hours" type="number" value={form.estimatedHours} onChange={(e) => setForm({ ...form, estimatedHours: e.target.value })} placeholder="e.g. 40" />
            <Select
              label="Priority"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              options={[{ value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }]}
            />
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
