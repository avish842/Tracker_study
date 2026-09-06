import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { studyApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { formatDate, formatTime, formatDateInput, GATE_SUBJECTS } from '../utils/helpers';
import { Plus, Edit2, Trash2, Clock, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

const SESSION_TYPES = ['Theory', 'PYQ', 'Revision', 'Mock'];

const TYPE_COLORS = {
  Theory: 'bg-blue-100 text-blue-700',
  PYQ: 'bg-yellow-100 text-yellow-700',
  Revision: 'bg-purple-100 text-purple-700',
  Mock: 'bg-red-100 text-red-700',
};

const DEFAULT_FORM = {
  date: new Date().toISOString().split('T')[0],
  subject: GATE_SUBJECTS[0],
  topic: '',
  duration: 60,
  questions: 0,
  type: 'Theory',
  notes: '',
};

export default function Planner() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showModal, setShowModal] = useState(false);
  const [editSession, setEditSession] = useState(null);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [delConfirm, setDelConfirm] = useState(null);
  const { addToast } = useToast();

  const load = async (date) => {
    setLoading(true);
    try {
      const r = await studyApi.getAll({ date });
      setSessions(r.data);
    } catch {
      addToast('Failed to load sessions', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(selectedDate); }, [selectedDate]);

  const changeDate = (days) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const openAdd = () => {
    setEditSession(null);
    setForm({ ...DEFAULT_FORM, date: selectedDate });
    setShowModal(true);
  };

  const openEdit = (s) => {
    setEditSession(s);
    setForm({
      date: formatDateInput(s.date),
      subject: s.subject,
      topic: s.topic,
      duration: s.duration,
      questions: s.questions,
      type: s.type,
      notes: s.notes,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editSession) {
        await studyApi.update(editSession._id, form);
        addToast('Session updated', 'success');
      } else {
        await studyApi.create(form);
        addToast('Session added', 'success');
      }
      setShowModal(false);
      load(selectedDate);
    } catch {
      addToast('Failed to save session', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await studyApi.delete(delConfirm);
      setDelConfirm(null);
      addToast('Session deleted', 'success');
      load(selectedDate);
    } catch {
      addToast('Failed to delete', 'error');
    }
  };

  const totalHours = sessions.reduce((s, sess) => s + sess.duration, 0);
  const totalQ = sessions.reduce((s, sess) => s + sess.questions, 0);
  const avgProductivity = sessions.length
    ? Math.round(sessions.reduce((s, sess) => s + (sess.productivityScore || 0), 0) / sessions.length) : 0;

  const displayDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long'
  });
  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6">
      {/* Date Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">{displayDate}</h1>
          {isToday && <span className="badge bg-primary-50 text-primary-600 mt-1">Today</span>}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => changeDate(-1)} className="btn-secondary p-2">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => setSelectedDate(new Date().toISOString().split('T')[0])} className="btn-secondary text-sm px-3">
            Today
          </button>
          <button onClick={() => changeDate(1)} className="btn-secondary p-2">
            <ChevronRight size={18} />
          </button>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2">
            <Plus size={16} /> Add Session
          </button>
        </div>
      </div>

      {/* Daily Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600">{formatTime(totalHours)}</div>
          <div className="text-xs text-slate-500 mt-1">Total Study</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-success-600">{totalQ}</div>
          <div className="text-xs text-slate-500 mt-1">Questions</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-warning-600">{avgProductivity}%</div>
          <div className="text-xs text-slate-500 mt-1">Productivity</div>
        </div>
      </div>

      {/* Session Timeline */}
      <div className="card">
        <h2 className="section-title mb-4">Study Timeline</h2>
        {loading ? (
          <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
        ) : sessions.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <Clock size={36} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">No sessions for this day</p>
            <button onClick={openAdd} className="btn-primary mt-4 text-sm">Add First Session</button>
          </div>
        ) : (
          <div className="space-y-3">
            {sessions.map((s, i) => (
              <motion.div
                key={s._id}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <div className="flex flex-col items-center shrink-0">
                  <div className="text-xs font-bold text-slate-500">
                    {new Date(s.date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-slate-800 text-sm truncate">{s.topic}</span>
                    <span className={`badge ${TYPE_COLORS[s.type]}`}>{s.type}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.subject}</div>
                  {s.notes && <div className="text-xs text-slate-400 mt-1 truncate">{s.notes}</div>}
                </div>
                <div className="text-right shrink-0">
                  <div className="font-bold text-sm text-slate-800">{formatTime(s.duration)}</div>
                  {s.questions > 0 && <div className="text-xs text-slate-500">{s.questions} Q</div>}
                </div>
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg hover:bg-white text-slate-400 hover:text-primary-600 transition-colors">
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => setDelConfirm(s._id)} className="p-1.5 rounded-lg hover:bg-white text-slate-400 hover:text-danger-600 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editSession ? 'Edit Session' : 'Add Study Session'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Date</label>
              <input type="date" className="input" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required />
            </div>
            <div>
              <label className="label">Subject</label>
              <select className="input" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}>
                {GATE_SUBJECTS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Topic</label>
            <input className="input" placeholder="Topic covered..." value={form.topic} onChange={e => setForm(f => ({ ...f, topic: e.target.value }))} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Duration (minutes)</label>
              <input type="number" min="5" className="input" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: Number(e.target.value) }))} required />
            </div>
            <div>
              <label className="label">Questions Solved</label>
              <input type="number" min="0" className="input" value={form.questions} onChange={e => setForm(f => ({ ...f, questions: Number(e.target.value) }))} />
            </div>
          </div>
          <div>
            <label className="label">Study Type</label>
            <div className="flex gap-2 flex-wrap">
              {SESSION_TYPES.map(t => (
                <button
                  key={t} type="button"
                  onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    form.type === t ? TYPE_COLORS[t] : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >{t}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Notes</label>
            <textarea className="input resize-none h-20" placeholder="Any notes..." value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1">{editSession ? 'Update' : 'Add Session'}</button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!delConfirm}
        title="Delete Session"
        message="Are you sure you want to delete this study session?"
        onConfirm={handleDelete}
        onCancel={() => setDelConfirm(null)}
        danger
      />
    </div>
  );
}
