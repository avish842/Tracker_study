import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Link2, ExternalLink, Search, Edit3, Trash2, Globe, BookOpen, Video, FileText } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { useResources, useCreateResource, useUpdateResource, useDeleteResource } from '../hooks/useQueryHooks';
import { ANIMATION } from '../lib/constants';

const typeConfig = {
  article: { icon: FileText, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
  video: { icon: Video, color: 'text-rose-400', bg: 'bg-rose-500/10' },
  course: { icon: BookOpen, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  documentation: { icon: Globe, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  other: { icon: Link2, color: 'text-amber-400', bg: 'bg-amber-500/10' },
};

export default function Resources() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ title: '', url: '', type: 'article', description: '' });

  const { data, isLoading } = useResources();
  const createMutation = useCreateResource();
  const updateMutation = useUpdateResource();
  const deleteMutation = useDeleteResource();

  const resources = (data?.data?.data || data?.data || []).filter((r) =>
    !search || r.title?.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditItem(null);
    setForm({ title: '', url: '', type: 'article', description: '' });
    setShowModal(true);
  };

  const openEdit = (res) => {
    setEditItem(res);
    setForm({ title: res.title, url: res.url || '', type: res.type || 'article', description: res.description || '' });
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

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Resources</h1>
          <p className="text-sm text-slate-400 mt-1">Collect and organize learning resources</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>Add Resource</Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search resources..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-indigo-500/30" />
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}
        </div>
      ) : resources.length === 0 ? (
        <EmptyState icon={Link2} title="No resources yet" description="Add your first learning resource."
          action={<Button icon={Plus} onClick={openCreate}>Add Resource</Button>} />
      ) : (
        <div className="space-y-3">
          {resources.map((res, index) => {
            const cfg = typeConfig[res.type] || typeConfig.other;
            const Icon = cfg.icon;
            return (
              <motion.div key={res._id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.03 }}>
                <Card className="group" hover>
                  <div className="flex items-center gap-4">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${cfg.bg}`}>
                      <Icon className={`w-5 h-5 ${cfg.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-100 truncate">{res.title}</h3>
                      {res.description && <p className="text-xs text-slate-400 truncate">{res.description}</p>}
                      {res.url && (
                        <a href={res.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300 mt-1">
                          <ExternalLink className="w-3 h-3" />
                          <span className="truncate max-w-[200px]">{res.url}</span>
                        </a>
                      )}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      <button onClick={() => openEdit(res)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => { if (confirm('Delete?')) deleteMutation.mutate(res._id); }} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editItem ? 'Edit Resource' : 'Add Resource'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. React Docs" required />
          <Input label="URL" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." />
          <Select label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
            options={[
              { value: 'article', label: 'Article' }, { value: 'video', label: 'Video' },
              { value: 'course', label: 'Course' }, { value: 'documentation', label: 'Documentation' },
              { value: 'other', label: 'Other' },
            ]} />
          <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Brief description" />
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button type="submit" isLoading={createMutation.isPending || updateMutation.isPending} className="flex-1">
              {editItem ? 'Update' : 'Add'}
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
