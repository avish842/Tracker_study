import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Zap, Search, Edit3, Trash2, TrendingUp } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import { useSkills, useCreateSkill, useUpdateSkill, useDeleteSkill } from '../hooks/useQueryHooks';
import { useCategories } from '../hooks/useQueryHooks';
import { getProficiencyLabel, getProficiencyColor } from '../lib/utils';
import { ANIMATION } from '../lib/constants';

export default function Skills() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', category: '', proficiencyLevel: 0, targetLevel: 5 });

  const { data, isLoading } = useSkills();
  const { data: catData } = useCategories();
  const createMutation = useCreateSkill();
  const updateMutation = useUpdateSkill();
  const deleteMutation = useDeleteSkill();

  const skills = (data?.data?.data || data?.data || []).filter((s) =>
    !search || s.name?.toLowerCase().includes(search.toLowerCase())
  );
  const categories = catData?.data?.data || catData?.data || [];

  const openCreate = () => {
    setEditItem(null);
    setForm({ name: '', category: '', proficiencyLevel: 0, targetLevel: 5 });
    setShowModal(true);
  };

  const openEdit = (skill) => {
    setEditItem(skill);
    setForm({
      name: skill.name,
      category: skill.category?._id || skill.category || '',
      proficiencyLevel: skill.proficiencyLevel || 0,
      targetLevel: skill.targetLevel || 5,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, proficiencyLevel: Number(form.proficiencyLevel), targetLevel: Number(form.targetLevel) };
    if (editItem) {
      updateMutation.mutate({ id: editItem._id, ...payload }, { onSuccess: () => setShowModal(false) });
    } else {
      createMutation.mutate(payload, { onSuccess: () => setShowModal(false) });
    }
  };

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Skills</h1>
          <p className="text-sm text-slate-400 mt-1">Track your proficiency across different skills</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>New Skill</Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search skills..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-indigo-500/30"
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-44 rounded-2xl" />)}
        </div>
      ) : skills.length === 0 ? (
        <EmptyState
          icon={Zap}
          title="No skills yet"
          description="Add skills you want to develop and track your growth."
          action={<Button icon={Plus} onClick={openCreate}>Add Skill</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, index) => {
            const progress = ((skill.proficiencyLevel || 0) / (skill.targetLevel || 5)) * 100;
            return (
              <motion.div key={skill._id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.04 }}>
                <Card className="group" hover>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/10">
                      <Zap className="w-5 h-5 text-violet-400" />
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEdit(skill)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => { if (confirm('Delete?')) deleteMutation.mutate(skill._id); }} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-semibold text-slate-100 mb-1">{skill.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`text-xs font-medium ${getProficiencyColor(skill.proficiencyLevel)}`}>
                      {getProficiencyLabel(skill.proficiencyLevel)}
                    </span>
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                  </div>

                  {/* Level indicators */}
                  <div className="flex gap-1.5 mb-3">
                    {[...Array(skill.targetLevel || 5)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 flex-1 rounded-full transition-colors ${
                          i < (skill.proficiencyLevel || 0) ? 'bg-violet-500' : 'bg-white/5'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Level {skill.proficiencyLevel || 0} / {skill.targetLevel || 5}</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editItem ? 'Edit Skill' : 'New Skill'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. React" required />
          <Select
            label="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            options={[{ value: '', label: 'Select category' }, ...categories.map((c) => ({ value: c._id, label: c.name }))]}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Current Level"
              value={form.proficiencyLevel}
              onChange={(e) => setForm({ ...form, proficiencyLevel: e.target.value })}
              options={[0,1,2,3,4,5].map((v) => ({ value: v, label: `${v} - ${getProficiencyLabel(v)}` }))}
            />
            <Select
              label="Target Level"
              value={form.targetLevel}
              onChange={(e) => setForm({ ...form, targetLevel: e.target.value })}
              options={[1,2,3,4,5].map((v) => ({ value: v, label: `${v} - ${getProficiencyLabel(v)}` }))}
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
