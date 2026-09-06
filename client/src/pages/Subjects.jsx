import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { subjectsApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import ProgressBar from '../components/ui/ProgressBar';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { TableSkeleton } from '../components/ui/Skeleton';
import { getDifficultyColor, getConfidenceColor, formatDate } from '../utils/helpers';
import { useDebounce } from '../hooks/useDebounce';
import {
  ChevronDown, ChevronUp, Check, Plus, Search, Edit2, Trash2,
  BookOpen, Star, StickyNote, Calendar, Brain
} from 'lucide-react';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

function StarRating({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          type="button"
          onClick={() => onChange && onChange(n)}
          className={`text-lg ${n <= value ? 'text-yellow-400' : 'text-slate-200'} hover:text-yellow-300 transition-colors`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function TopicRow({ topic, onUpdate, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...topic });
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const handleToggle = async () => {
    setSaving(true);
    try {
      await onUpdate(topic._id, { completed: !topic.completed });
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(topic._id, form);
      setEditing(false);
      addToast('Topic updated', 'success');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`border rounded-xl transition-colors ${topic.completed ? 'bg-success-50 border-success-100' : 'bg-white border-slate-100'}`}>
      <div className="flex items-center gap-3 p-3">
        <button
          onClick={handleToggle}
          disabled={saving}
          className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
            topic.completed ? 'bg-success-600 border-success-600' : 'border-slate-300 hover:border-primary-500'
          }`}
        >
          {topic.completed && <Check size={12} className="text-white" />}
        </button>
        <span className={`flex-1 text-sm font-medium truncate ${topic.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
          {topic.name}
        </span>
        <span className={`badge ${getDifficultyColor(topic.difficulty)} text-xs hidden sm:flex`}>
          {topic.difficulty}
        </span>
        <StarRating value={topic.confidence} />
        <button onClick={() => setExpanded(!expanded)} className="text-slate-400 hover:text-slate-600 transition-colors p-1">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-3">
              {editing ? (
                <div className="space-y-3">
                  <div>
                    <label className="label">Difficulty</label>
                    <div className="flex gap-2">
                      {DIFFICULTIES.map(d => (
                        <button
                          key={d} type="button"
                          onClick={() => setForm(f => ({ ...f, difficulty: d }))}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            form.difficulty === d ? getDifficultyColor(d) : 'bg-slate-100 text-slate-500'
                          }`}
                        >{d}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="label">Confidence</label>
                    <StarRating value={form.confidence} onChange={v => setForm(f => ({ ...f, confidence: v }))} />
                  </div>
                  <div>
                    <label className="label">Notes</label>
                    <textarea
                      className="input resize-none h-20"
                      value={form.notes}
                      onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                      placeholder="Add notes..."
                    />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleSave} disabled={saving} className="btn-primary text-sm flex-1">Save</button>
                    <button onClick={() => setEditing(false)} className="btn-secondary text-sm">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {topic.notes && (
                    <div className="flex gap-2 text-sm text-slate-600">
                      <StickyNote size={14} className="shrink-0 mt-0.5 text-slate-400" />
                      <span>{topic.notes}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs text-slate-500">
                    {topic.completedDate && <span>✅ Completed: {formatDate(topic.completedDate)}</span>}
                    {topic.lastRevised && <span>🔁 Revised: {formatDate(topic.lastRevised)}</span>}
                    {topic.nextRevision && <span>📅 Next: {formatDate(topic.nextRevision)}</span>}
                    <span>Stage: {topic.revisionStage || 0}/6</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(true)} className="btn-secondary text-xs flex items-center gap-1">
                      <Edit2 size={12} /> Edit
                    </button>
                    <button onClick={() => onDelete(topic._id)} className="btn-danger text-xs flex items-center gap-1">
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SubjectCard({ subject, onRefresh }) {
  const [expanded, setExpanded] = useState(false);
  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopic, setNewTopic] = useState('');
  const [delConfirm, setDelConfirm] = useState(null);
  const { addToast } = useToast();

  const progress = subject.topics.length
    ? Math.round((subject.topics.filter(t => t.completed).length / subject.topics.length) * 100) : 0;

  const handleUpdateTopic = async (topicId, data) => {
    await subjectsApi.updateTopic(topicId, data);
    onRefresh();
  };

  const handleDeleteTopic = async (topicId) => {
    setDelConfirm(topicId);
  };

  const confirmDelete = async () => {
    await subjectsApi.deleteTopic(delConfirm);
    setDelConfirm(null);
    onRefresh();
    addToast('Topic deleted', 'success');
  };

  const handleAddTopic = async () => {
    if (!newTopic.trim()) return;
    await subjectsApi.addTopic(subject._id, { name: newTopic.trim() });
    setNewTopic('');
    setShowAddTopic(false);
    onRefresh();
    addToast('Topic added', 'success');
  };

  return (
    <motion.div className="card" layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <button className="w-full" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
            <BookOpen size={18} className="text-primary-600" />
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="font-semibold text-slate-800 truncate">{subject.name}</div>
            <div className="text-xs text-slate-500">
              {subject.topics.filter(t => t.completed).length}/{subject.topics.length} topics completed
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-bold ${progress === 100 ? 'text-success-600' : 'text-primary-600'}`}>
              {progress}%
            </span>
            {expanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
          </div>
        </div>
        <ProgressBar
          value={progress}
          color={progress === 100 ? 'success' : 'primary'}
          size="sm"
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} className="overflow-hidden"
          >
            <div className="mt-4 space-y-2">
              {subject.topics.map(topic => (
                <TopicRow key={topic._id} topic={topic} onUpdate={handleUpdateTopic} onDelete={handleDeleteTopic} />
              ))}
              {showAddTopic ? (
                <div className="flex gap-2 mt-2">
                  <input
                    className="input flex-1"
                    placeholder="Topic name..."
                    value={newTopic}
                    onChange={e => setNewTopic(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddTopic()}
                    autoFocus
                  />
                  <button onClick={handleAddTopic} className="btn-primary text-sm">Add</button>
                  <button onClick={() => setShowAddTopic(false)} className="btn-secondary text-sm">Cancel</button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddTopic(true)}
                  className="w-full flex items-center gap-2 p-2 text-sm text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                >
                  <Plus size={14} /> Add Topic
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={!!delConfirm}
        title="Delete Topic"
        message="This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDelConfirm(null)}
        danger
      />
    </motion.div>
  );
}

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isAddSubjectModalOpen, setIsAddSubjectModalOpen] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [creatingSubject, setCreatingSubject] = useState(false);
  const debouncedSearch = useDebounce(search);
  const { addToast } = useToast();

  const load = async () => {
    try {
      const r = await subjectsApi.getAll();
      setSubjects(r.data);
    } catch {
      addToast('Failed to load subjects', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = subjects.filter(s =>
    !debouncedSearch ||
    s.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    s.topics.some(t => t.name.toLowerCase().includes(debouncedSearch.toLowerCase()))
  );

  const totalProgress = subjects.length
    ? Math.round(subjects.reduce((acc, s) => {
        const p = s.topics.length ? (s.topics.filter(t => t.completed).length / s.topics.length) * 100 : 0;
        return acc + p;
      }, 0) / subjects.length) : 0;

  const handleCreateSubject = async (e) => {
    e.preventDefault();
    if (!newSubjectName.trim()) return;
    
    setCreatingSubject(true);
    try {
      await subjectsApi.create({
        name: newSubjectName.trim(),
        order: subjects.length + 1,
        topics: []
      });
      addToast('Subject created successfully', 'success');
      setNewSubjectName('');
      setIsAddSubjectModalOpen(false);
      load(); // Reload subjects
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to create subject', 'error');
    } finally {
      setCreatingSubject(false);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div>
          <h1 className="page-title">Subject Manager</h1>
          <p className="text-sm text-slate-500 mt-0.5">Overall: {totalProgress}% complete</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="input pl-9 w-full"
              placeholder="Search subjects or topics..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsAddSubjectModalOpen(true)}
            className="btn-primary shrink-0 flex items-center gap-2"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Add Subject</span>
          </button>
        </div>
      </div>

      {/* Overall progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-slate-600">Syllabus Completion</span>
          <span className="font-bold text-primary-600">{totalProgress}%</span>
        </div>
        <ProgressBar value={totalProgress} size="lg" showLabel />
      </div>

      {loading ? (
        <div className="space-y-4"><TableSkeleton rows={11} /></div>
      ) : (
        <div className="space-y-4">
          {filtered.map(s => (
            <SubjectCard key={s._id} subject={s} onRefresh={load} />
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <Brain size={40} className="mx-auto mb-3 opacity-30" />
              <p>No subjects found</p>
              <button 
                onClick={() => setIsAddSubjectModalOpen(true)}
                className="mt-4 text-primary-600 font-medium hover:underline"
              >
                Create your first subject
              </button>
            </div>
          )}
        </div>
      )}

      {/* Create Subject Modal */}
      <Modal
        isOpen={isAddSubjectModalOpen}
        onClose={() => setIsAddSubjectModalOpen(false)}
        title="Create New Subject"
      >
        <form onSubmit={handleCreateSubject} className="space-y-4">
          <div>
            <label className="label">Subject Name</label>
            <input
              type="text"
              required
              className="input w-full"
              placeholder="e.g., General Aptitude"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsAddSubjectModalOpen(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creatingSubject || !newSubjectName.trim()}
              className="btn-primary"
            >
              {creatingSubject ? 'Creating...' : 'Create Subject'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
