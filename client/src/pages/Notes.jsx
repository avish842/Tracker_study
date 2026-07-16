import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, FileText, Search, Edit3, Trash2, Eye, Clock } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import Tabs from '../components/ui/Tabs';
import { useNotes, useCreateNote, useUpdateNote, useDeleteNote } from '../hooks/useQueryHooks';
import { formatRelativeTime, truncate } from '../lib/utils';
import { ANIMATION } from '../lib/constants';

export default function Notes() {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [viewNote, setViewNote] = useState(null);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('write');
  const [form, setForm] = useState({ title: '', content: '', tags: '' });

  const { data, isLoading } = useNotes();
  const createMutation = useCreateNote();
  const updateMutation = useUpdateNote();
  const deleteMutation = useDeleteNote();

  const notes = (data?.data?.data || data?.data || []).filter((n) =>
    !search || n.title?.toLowerCase().includes(search.toLowerCase()) || n.content?.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditItem(null);
    setForm({ title: '', content: '', tags: '' });
    setActiveTab('write');
    setShowModal(true);
  };

  const openEdit = (note) => {
    setEditItem(note);
    setForm({ title: note.title, content: note.content || '', tags: (note.tags || []).join(', ') });
    setActiveTab('write');
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [] };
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
          <h1 className="text-2xl font-bold text-slate-100">Notes</h1>
          <p className="text-sm text-slate-400 mt-1">Write and organize your study notes in Markdown</p>
        </div>
        <Button icon={Plus} onClick={openCreate}>New Note</Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notes..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-indigo-500/30"
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)}
        </div>
      ) : notes.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No notes yet"
          description="Create your first note to start documenting your studies."
          action={<Button icon={Plus} onClick={openCreate}>Create Note</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note, index) => (
            <motion.div key={note._id} {...ANIMATION.staggerItem} transition={{ delay: index * 0.04 }}>
              <Card className="group cursor-pointer" hover onClick={() => setViewNote(note)}>
                <div className="flex items-start justify-between mb-2">
                  <FileText className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={(e) => { e.stopPropagation(); openEdit(note); }} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); if (confirm('Delete?')) deleteMutation.mutate(note._id); }} className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="font-semibold text-slate-100 mb-1">{note.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-3 mb-3">{truncate(note.content, 120)}</p>
                {note.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {note.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-[10px] font-medium text-indigo-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                  <Clock className="w-3 h-3" />
                  <span>{formatRelativeTime(note.updatedAt || note.createdAt)}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* View Note Modal */}
      <Modal isOpen={!!viewNote} onClose={() => setViewNote(null)} title={viewNote?.title} size="lg">
        <div className="markdown-body">
          <ReactMarkdown>{viewNote?.content || ''}</ReactMarkdown>
        </div>
        <div className="flex gap-2 mt-6 pt-4 border-t border-white/5">
          <Button variant="secondary" icon={Edit3} onClick={() => { openEdit(viewNote); setViewNote(null); }}>Edit</Button>
        </div>
      </Modal>

      {/* Create/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editItem ? 'Edit Note' : 'New Note'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Note title" required />
          
          {/* Editor Tabs */}
          <div>
            <div className="flex gap-2 mb-2">
              <button type="button" onClick={() => setActiveTab('write')} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === 'write' ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-400 hover:text-slate-200'}`}>
                Write
              </button>
              <button type="button" onClick={() => setActiveTab('preview')} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === 'preview' ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-400 hover:text-slate-200'}`}>
                Preview
              </button>
            </div>
            {activeTab === 'write' ? (
              <textarea
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Write your note in Markdown..."
                rows={12}
                className="w-full rounded-xl glass-input p-4 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-indigo-500/30 resize-none font-mono"
              />
            ) : (
              <div className="rounded-xl glass-input p-4 min-h-[300px] markdown-body">
                <ReactMarkdown>{form.content || '*Nothing to preview*'}</ReactMarkdown>
              </div>
            )}
          </div>

          <Input label="Tags" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="react, hooks, state (comma separated)" />
          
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
