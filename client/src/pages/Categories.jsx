import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, FolderKanban, Search, Edit3, Trash2 } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '../hooks/useQueryHooks';
import { getCategoryColor } from '../lib/utils';
import { ANIMATION } from '../lib/constants';

export default function Categories() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', color: '#6366f1', icon: '📚' });

  const { data, isLoading } = useCategories();
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  const categories = data?.data?.data || data?.data || [];

  const openCreate = () => {
    setEditItem(null);
    setForm({ name: '', description: '', color: '#6366f1', icon: '📚' });
    setShowModal(true);
  };

  const openEdit = (cat) => {
    setEditItem(cat);
    setForm({ name: cat.name, description: cat.description || '', color: cat.color || '#6366f1', icon: cat.icon || '📚' });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editItem) {
      updateMutation.mutate({ id: editItem._id, ...form }, { onSuccess: () => setShowModal(false) });
    } else {
      createMutation.mutate(form, { onSuccess: () => setShowModal(false) });
    }
  };

  const handleDelete = (id) => {
    if (confirm('Delete this category?')) deleteMutation.mutate(id);
  };

  const icons = ['📚', '💻', '🧮', '🎨', '🔬', '📊', '🌍', '🎯', '⚡', '🧠', '🎵', '📐'];

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Categories</h1>
          <p className="text-sm text-slate-400 mt-1">Organize your subjects into categories</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>New Category</Button>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-2xl" />
          ))}
        </div>
      ) : categories.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No categories yet"
          description="Create your first category to organize your study subjects."
          action={<Button icon={Plus} onClick={openCreate}>Create Category</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, index) => {
            const color = getCategoryColor(index);
            return (
              <motion.div key={cat._id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.05 }}>
                <Card className="relative group" hover>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${color.bg} text-2xl`}>
                      {cat.icon || '📚'}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEdit(cat)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDelete(cat._id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <h3 className="font-semibold text-slate-100 mb-1">{cat.name}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{cat.description || 'No description'}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
                    <span>{cat.subjectCount || 0} subjects</span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editItem ? 'Edit Category' : 'New Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Icon</label>
            <div className="flex flex-wrap gap-2">
              {icons.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setForm({ ...form, icon })}
                  className={`w-10 h-10 rounded-lg text-lg flex items-center justify-center transition-all ${
                    form.icon === icon ? 'bg-indigo-500/20 ring-2 ring-indigo-500/50' : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <Input
            label="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Computer Science"
            required
          />
          <Input
            label="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Brief description..."
          />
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
