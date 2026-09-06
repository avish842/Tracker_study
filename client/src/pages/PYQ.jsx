import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { pyqApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { GATE_SUBJECTS, formatDate } from '../utils/helpers';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Plus, Edit2, Trash2, FileText, TrendingUp, Target, Clock } from 'lucide-react';

const YEARS = Array.from({ length: 15 }, (_, i) => 2024 - i);
const DEFAULT_FORM = { subject: GATE_SUBJECTS[0], year: 2024, attempted: 0, correct: 0, wrong: 0, marks: 0, time: 0, totalQuestions: 0, notes: '' };

export default function PYQ() {
  const [pyqs, setPyqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [delConfirm, setDelConfirm] = useState(null);
  const [filterSubject, setFilterSubject] = useState('');
  const [filterYear, setFilterYear] = useState('');
  const { addToast } = useToast();

  const load = async () => {
    try {
      const r = await pyqApi.getAll({ subject: filterSubject, year: filterYear });
      setPyqs(r.data);
    } catch { addToast('Failed to load PYQs', 'error'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [filterSubject, filterYear]);

  const openAdd = () => { setEditItem(null); setForm(DEFAULT_FORM); setShowModal(true); };
  const openEdit = (item) => {
    setEditItem(item);
    setForm({ subject: item.subject, year: item.year, attempted: item.attempted, correct: item.correct, wrong: item.wrong, marks: item.marks, time: item.time, totalQuestions: item.totalQuestions, notes: item.notes });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) { await pyqApi.update(editItem._id, form); addToast('PYQ updated', 'success'); }
      else { await pyqApi.create(form); addToast('PYQ added', 'success'); }
      setShowModal(false); load();
    } catch { addToast('Failed to save', 'error'); }
  };

  const handleDelete = async () => {
    try { await pyqApi.delete(delConfirm); setDelConfirm(null); addToast('Deleted', 'success'); load(); }
    catch { addToast('Failed to delete', 'error'); }
  };

  // Chart data
  const subjectData = GATE_SUBJECTS.map(s => {
    const items = pyqs.filter(p => p.subject === s);
    const total = items.reduce((a, b) => a + b.attempted, 0);
    const correct = items.reduce((a, b) => a + b.correct, 0);
    return { name: s.split(' ').slice(-1)[0], accuracy: total > 0 ? Math.round(correct / total * 100) : 0 };
  }).filter(d => d.accuracy > 0);

  const yearData = YEARS.slice(0, 10).reverse().map(y => {
    const items = pyqs.filter(p => p.year === y);
    const total = items.reduce((a, b) => a + b.attempted, 0);
    const correct = items.reduce((a, b) => a + b.correct, 0);
    return { year: y, attempted: total, accuracy: total > 0 ? Math.round(correct / total * 100) : 0 };
  }).filter(d => d.attempted > 0);

  const totalAttempted = pyqs.reduce((s, p) => s + p.attempted, 0);
  const totalCorrect = pyqs.reduce((s, p) => s + p.correct, 0);
  const overallAccuracy = totalAttempted > 0 ? Math.round(totalCorrect / totalAttempted * 100) : 0;

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6">
      <div className="flex items-center justify-between">
        <h1 className="page-title">PYQ Manager</h1>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={16} /> Add PYQ</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600">{totalAttempted}</div>
          <div className="text-xs text-slate-500">Total Attempted</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-success-600">{overallAccuracy}%</div>
          <div className="text-xs text-slate-500">Accuracy</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-warning-600">{pyqs.length}</div>
          <div className="text-xs text-slate-500">Sessions</div>
        </div>
      </div>

      {/* Charts */}
      {subjectData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="section-title mb-4">Subject Accuracy</h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={subjectData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Tooltip formatter={v => `${v}%`} />
                <Bar dataKey="accuracy" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <h2 className="section-title mb-4">Year Performance</h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={yearData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="year" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Tooltip formatter={v => `${v}%`} />
                <Line type="monotone" dataKey="accuracy" stroke="#2563EB" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <select className="input w-auto text-sm" value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
          <option value="">All Subjects</option>
          {GATE_SUBJECTS.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="input w-auto text-sm" value={filterYear} onChange={e => setFilterYear(e.target.value)}>
          <option value="">All Years</option>
          {YEARS.map(y => <option key={y}>{y}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs border-b border-slate-100">
                <th className="pb-3 pr-4 font-semibold">Subject</th>
                <th className="pb-3 pr-4 font-semibold">Year</th>
                <th className="pb-3 pr-4 font-semibold">Attempted</th>
                <th className="pb-3 pr-4 font-semibold">Correct</th>
                <th className="pb-3 pr-4 font-semibold">Wrong</th>
                <th className="pb-3 pr-4 font-semibold">Accuracy</th>
                <th className="pb-3 pr-4 font-semibold">Negative</th>
                <th className="pb-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}><td colSpan={8} className="py-3"><div className="skeleton h-4 w-full" /></td></tr>
                ))
              ) : pyqs.length === 0 ? (
                <tr><td colSpan={8} className="py-12 text-center text-slate-400">
                  <FileText size={32} className="mx-auto mb-2 opacity-30" />
                  <p>No PYQ records yet</p>
                </td></tr>
              ) : pyqs.map(p => (
                <motion.tr key={p._id} className="hover:bg-slate-50 transition-colors"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <td className="py-3 pr-4 font-medium text-slate-800 max-w-[120px] truncate">{p.subject}</td>
                  <td className="py-3 pr-4 text-slate-600">{p.year}</td>
                  <td className="py-3 pr-4">{p.attempted}</td>
                  <td className="py-3 pr-4 text-success-600 font-medium">{p.correct}</td>
                  <td className="py-3 pr-4 text-danger-600 font-medium">{p.wrong}</td>
                  <td className="py-3 pr-4">
                    <span className={`badge ${p.accuracy >= 70 ? 'bg-success-50 text-success-600' : p.accuracy >= 50 ? 'bg-warning-50 text-warning-600' : 'bg-danger-50 text-danger-600'}`}>
                      {p.accuracy}%
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-danger-600 text-xs">{p.negativeMarks ? `-${p.negativeMarks}` : '0'}</td>
                  <td className="py-3">
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition-colors"><Edit2 size={14} /></button>
                      <button onClick={() => setDelConfirm(p._id)} className="p-1.5 rounded-lg hover:bg-danger-50 text-slate-400 hover:text-danger-600 transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editItem ? 'Edit PYQ Record' : 'Add PYQ Record'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Subject</label>
              <select className="input" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}>
                {GATE_SUBJECTS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Year</label>
              <select className="input" value={form.year} onChange={e => setForm(f => ({ ...f, year: Number(e.target.value) }))}>
                {YEARS.map(y => <option key={y}>{y}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Total Questions</label>
              <input type="number" min="0" className="input" value={form.totalQuestions} onChange={e => setForm(f => ({ ...f, totalQuestions: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="label">Attempted</label>
              <input type="number" min="0" className="input" value={form.attempted} onChange={e => setForm(f => ({ ...f, attempted: Number(e.target.value) }))} required />
            </div>
            <div>
              <label className="label">Correct</label>
              <input type="number" min="0" className="input" value={form.correct} onChange={e => setForm(f => ({ ...f, correct: Number(e.target.value) }))} required />
            </div>
            <div>
              <label className="label">Wrong</label>
              <input type="number" min="0" className="input" value={form.wrong} onChange={e => setForm(f => ({ ...f, wrong: Number(e.target.value) }))} required />
            </div>
            <div>
              <label className="label">Marks Obtained</label>
              <input type="number" step="0.5" className="input" value={form.marks} onChange={e => setForm(f => ({ ...f, marks: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="label">Time Taken (min)</label>
              <input type="number" min="0" className="input" value={form.time} onChange={e => setForm(f => ({ ...f, time: Number(e.target.value) }))} />
            </div>
          </div>
          <div>
            <label className="label">Notes</label>
            <textarea className="input resize-none h-16" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-1">{editItem ? 'Update' : 'Add'}</button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!delConfirm} title="Delete PYQ Record" message="This cannot be undone." onConfirm={handleDelete} onCancel={() => setDelConfirm(null)} danger />
    </div>
  );
}
