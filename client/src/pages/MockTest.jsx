import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { GATE_SUBJECTS, formatDate, formatDateInput } from '../utils/helpers';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Plus, Edit2, Trash2, BarChart3, TrendingUp, Trophy, AlertCircle } from 'lucide-react';

const DEFAULT_FORM = {
  name: '', date: new Date().toISOString().split('T')[0],
  score: 0, totalMarks: 100, attempted: 0, correct: 0, wrong: 0, time: 180,
  weakSubjects: [], notes: ''
};

function InsightCard({ mocks }) {
  if (mocks.length < 2) return null;
  const last = mocks[mocks.length - 1];
  const prev = mocks[mocks.length - 2];
  const diff = last.score - prev.score;

  return (
    <div className={`card border-l-4 ${diff >= 0 ? 'border-success-600 bg-success-50' : 'border-danger-600 bg-danger-50'}`}>
      <div className="flex items-center gap-3">
        <TrendingUp size={20} className={diff >= 0 ? 'text-success-600' : 'text-danger-600'} />
        <div>
          <div className="font-semibold text-slate-800 text-sm">AI Insight</div>
          <div className="text-sm text-slate-600">
            {diff >= 0
              ? `📈 Your score improved by ${diff} points in the last mock!`
              : `📉 Your score dropped by ${Math.abs(diff)} points. Focus on weak areas.`
            }
            {last.weakSubjects?.length > 0 && ` Weak: ${last.weakSubjects.join(', ')}.`}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MockTest() {
  const [mocks, setMocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [delConfirm, setDelConfirm] = useState(null);
  const { addToast } = useToast();

  const load = async () => {
    try { const r = await mockApi.getAll(); setMocks(r.data.reverse()); }
    catch { addToast('Failed to load mocks', 'error'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditItem(null); setForm(DEFAULT_FORM); setShowModal(true); };
  const openEdit = (item) => {
    setEditItem(item);
    setForm({ name: item.name, date: formatDateInput(item.date), score: item.score, totalMarks: item.totalMarks, attempted: item.attempted, correct: item.correct, wrong: item.wrong, time: item.time, weakSubjects: item.weakSubjects || [], notes: item.notes });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { ...form, accuracy: form.attempted > 0 ? Math.round(form.correct / form.attempted * 100) : 0 };
      if (editItem) { await mockApi.update(editItem._id, data); addToast('Updated', 'success'); }
      else { await mockApi.create(data); addToast('Mock added', 'success'); }
      setShowModal(false); load();
    } catch { addToast('Failed to save', 'error'); }
  };

  const handleDelete = async () => {
    try { await mockApi.delete(delConfirm); setDelConfirm(null); addToast('Deleted', 'success'); load(); }
    catch { addToast('Failed to delete', 'error'); }
  };

  const toggleWeakSubject = (s) => {
    setForm(f => ({
      ...f,
      weakSubjects: f.weakSubjects.includes(s)
        ? f.weakSubjects.filter(x => x !== s)
        : [...f.weakSubjects, s]
    }));
  };

  // Stats
  const scores = mocks.map(m => m.score);
  const highest = scores.length ? Math.max(...scores) : 0;
  const lowest = scores.length ? Math.min(...scores) : 0;
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const lastFive = scores.slice(-5);
  const lastFiveAvg = lastFive.length ? Math.round(lastFive.reduce((a, b) => a + b, 0) / lastFive.length) : 0;

  const chartData = mocks.map((m, i) => ({
    name: `M${i + 1}`,
    score: m.score,
    accuracy: m.accuracy || Math.round((m.correct / (m.attempted || 1)) * 100),
    date: formatDate(m.date)
  }));

  const radarData = GATE_SUBJECTS.slice(0, 8).map(s => {
    const weak = mocks.filter(m => m.weakSubjects?.includes(s)).length;
    return { subject: s.split(' ').slice(-1)[0], weakness: weak };
  });

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6">
      <div className="flex items-center justify-between">
        <h1 className="page-title">Mock Test Analytics</h1>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={16} /> Add Mock</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Highest', value: highest, icon: Trophy, color: 'success' },
          { label: 'Lowest', value: lowest, icon: AlertCircle, color: 'danger' },
          { label: 'Average', value: avg, icon: BarChart3, color: 'primary' },
          { label: 'Last 5 Avg', value: lastFiveAvg, icon: TrendingUp, color: 'warning' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <s.icon size={20} className={`mx-auto mb-2 text-${s.color}-600`} />
            <div className={`text-2xl font-bold text-${s.color}-600`}>{s.value}</div>
            <div className="text-xs text-slate-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Insight */}
      {mocks.length >= 2 && <InsightCard mocks={mocks} />}

      {/* Charts */}
      {chartData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="section-title mb-4">Score Trend</h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Tooltip content={({ active, payload }) => active && payload?.length ? (
                  <div className="bg-white shadow-lg rounded-lg p-2 text-xs border border-slate-100">
                    <div className="font-bold">{payload[0]?.payload.date}</div>
                    <div>Score: <span className="text-primary-600 font-bold">{payload[0]?.value}</span></div>
                    <div>Accuracy: <span className="text-success-600 font-bold">{payload[1]?.value}%</span></div>
                  </div>
                ) : null} />
                <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={2} dot={{ r: 4 }} name="Score" />
                <Line type="monotone" dataKey="accuracy" stroke="#16A34A" strokeWidth={2} dot={{ r: 4 }} name="Accuracy" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <h2 className="section-title mb-4">Subject Weakness Radar</h2>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9 }} />
                <PolarRadiusAxis tick={{ fontSize: 8 }} />
                <Radar name="Weakness" dataKey="weakness" stroke="#DC2626" fill="#DC2626" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Mock List */}
      <div className="space-y-3">
        {loading ? (
          [...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl" />)
        ) : mocks.length === 0 ? (
          <div className="card text-center py-16 text-slate-400">
            <BarChart3 size={40} className="mx-auto mb-3 opacity-30" />
            <p>No mock tests yet. Add your first!</p>
          </div>
        ) : mocks.map((m, i) => {
          const acc = m.accuracy || (m.attempted > 0 ? Math.round(m.correct / m.attempted * 100) : 0);
          return (
            <motion.div key={m._id} className="card flex items-center gap-4"
              initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 ${
                m.score >= 70 ? 'bg-success-50' : m.score >= 50 ? 'bg-warning-50' : 'bg-danger-50'
              }`}>
                <span className={`text-lg font-bold ${m.score >= 70 ? 'text-success-600' : m.score >= 50 ? 'text-warning-600' : 'text-danger-600'}`}>
                  {m.score}
                </span>
                <span className="text-xs text-slate-400">/{m.totalMarks}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-slate-800 truncate">{m.name}</div>
                <div className="text-xs text-slate-500">{formatDate(m.date)}</div>
                <div className="flex gap-2 mt-1 flex-wrap">
                  <span className="text-xs text-slate-500">{m.correct}✓ {m.wrong}✗ {acc}% acc</span>
                  {m.weakSubjects?.slice(0, 2).map(s => (
                    <span key={s} className="badge bg-danger-50 text-danger-600 text-xs">{s.split(' ').slice(-1)[0]}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => openEdit(m)} className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition-colors"><Edit2 size={14} /></button>
                <button onClick={() => setDelConfirm(m._id)} className="p-1.5 rounded-lg hover:bg-danger-50 text-slate-400 hover:text-danger-600 transition-colors"><Trash2 size={14} /></button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editItem ? 'Edit Mock' : 'Add Mock Test'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="label">Mock Name</label>
              <input className="input" placeholder="e.g. Mock Test 1" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            </div>
            <div>
              <label className="label">Date</label>
              <input type="date" className="input" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required />
            </div>
            <div>
              <label className="label">Time (minutes)</label>
              <input type="number" min="0" className="input" value={form.time} onChange={e => setForm(f => ({ ...f, time: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="label">Score</label>
              <input type="number" step="0.5" className="input" value={form.score} onChange={e => setForm(f => ({ ...f, score: Number(e.target.value) }))} required />
            </div>
            <div>
              <label className="label">Total Marks</label>
              <input type="number" min="1" className="input" value={form.totalMarks} onChange={e => setForm(f => ({ ...f, totalMarks: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="label">Attempted</label>
              <input type="number" min="0" className="input" value={form.attempted} onChange={e => setForm(f => ({ ...f, attempted: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="label">Correct</label>
              <input type="number" min="0" className="input" value={form.correct} onChange={e => setForm(f => ({ ...f, correct: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="label">Wrong</label>
              <input type="number" min="0" className="input" value={form.wrong} onChange={e => setForm(f => ({ ...f, wrong: Number(e.target.value) }))} />
            </div>
          </div>
          <div>
            <label className="label">Weak Subjects (select all that apply)</label>
            <div className="flex flex-wrap gap-2">
              {GATE_SUBJECTS.map(s => (
                <button key={s} type="button" onClick={() => toggleWeakSubject(s)}
                  className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                    form.weakSubjects.includes(s) ? 'bg-danger-100 text-danger-700' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}>{s.split(' ').slice(-1)[0]}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Notes</label>
            <textarea className="input resize-none h-16" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-1">{editItem ? 'Update' : 'Add Mock'}</button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={!!delConfirm} title="Delete Mock" message="This cannot be undone." onConfirm={handleDelete} onCancel={() => setDelConfirm(null)} danger />
    </div>
  );
}
