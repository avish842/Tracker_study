import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { revisionApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import Modal from '../components/ui/Modal';
import { getDifficultyColor, getConfidenceColor, formatDate, daysFromNow, GATE_SUBJECTS } from '../utils/helpers';
import { RotateCcw, AlertCircle, Calendar, CheckCircle, Brain, Filter, Clock } from 'lucide-react';

const TABS = ['Due Today', 'Upcoming 7 Days', 'Weak Topics', 'All History'];

const STAGE_LABELS = { 1: '1D', 2: '3D', 3: '7D', 4: '15D', 5: '30D', 6: '60D' };

function RevisionCard({ topic, onMarkRevised, showMarkBtn = true }) {
  const [marking, setMarking] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [minutes, setMinutes] = useState(30);
  const [confidence, setConfidence] = useState(topic.confidence || 3);
  const { addToast } = useToast();

  const handleMark = async () => {
    setMarking(true);
    try {
      await revisionApi.markRevised(topic.topicId, { minutes, confidence });
      addToast('✅ Marked as revised! Next revision scheduled.', 'success');
      setShowForm(false);
      onMarkRevised();
    } catch {
      addToast('Failed to mark as revised', 'error');
    } finally {
      setMarking(false);
    }
  };

  return (
    <motion.div
      className="card hover:shadow-md transition-shadow"
      initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-slate-800 truncate">{topic.topicName}</div>
          <div className="text-sm text-slate-500 mt-0.5">{topic.subjectName}</div>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className={`badge ${getDifficultyColor(topic.difficulty)}`}>{topic.difficulty}</span>
            <span className="badge bg-slate-100 text-slate-600">
              Stage {topic.revisionStage || 1} → {STAGE_LABELS[(topic.revisionStage || 1) + 1] || '✓'}
            </span>
            <span className={`text-sm font-medium ${getConfidenceColor(topic.confidence)}`}>
              {'★'.repeat(topic.confidence || 1)}{'☆'.repeat(5 - (topic.confidence || 1))}
            </span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xs text-slate-500 mb-1">{daysFromNow(topic.nextRevision)}</div>
          {showMarkBtn && !showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary text-xs flex items-center gap-1"
            >
              <RotateCcw size={12} /> Mark Revised
            </button>
          )}
        </div>
      </div>
      {showForm && (
        <div className="mt-3 pt-3 border-t border-slate-100 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label text-xs">Time Spent (min)</label>
              <input
                type="number" min="5" className="input text-sm"
                value={minutes} onChange={e => setMinutes(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="label text-xs">Confidence (1-5)</label>
              <input
                type="number" min="1" max="5" className="input text-sm"
                value={confidence} onChange={e => setConfidence(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleMark} disabled={marking} className="btn-primary text-sm flex-1">
              {marking ? 'Saving...' : 'Confirm Revision'}
            </button>
            <button onClick={() => setShowForm(false)} className="btn-secondary text-sm">Cancel</button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function Revision() {
  const [tab, setTab] = useState('Due Today');
  const [today, setToday] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [weak, setWeak] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterSubject, setFilterSubject] = useState('');
  const [filterDiff, setFilterDiff] = useState('');
  const { addToast } = useToast();

  const loadAll = async () => {
    setLoading(true);
    try {
      const [t, u, w, h] = await Promise.all([
        revisionApi.getToday(),
        revisionApi.getUpcoming(),
        revisionApi.getWeak(),
        revisionApi.getAll(),
      ]);
      setToday(t.data);
      setUpcoming(u.data);
      setWeak(w.data);
      setHistory(h.data);
    } catch {
      addToast('Failed to load revisions', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  const applyFilters = (items) => {
    return items.filter(item => {
      if (filterSubject && item.subjectName !== filterSubject) return false;
      if (filterDiff && item.difficulty !== filterDiff) return false;
      return true;
    });
  };

  const tabs = [
    { label: 'Due Today', data: applyFilters(today), badge: today.length, color: 'text-danger-600' },
    { label: 'Upcoming 7 Days', data: applyFilters(upcoming), badge: upcoming.length, color: 'text-warning-600' },
    { label: 'Weak Topics', data: applyFilters(weak), badge: weak.length, color: 'text-danger-600' },
    { label: 'All History', data: history, badge: history.length, color: 'text-slate-600' },
  ];

  const currentTab = tabs.find(t => t.label === tab);

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6">
      {/* Header */}
      <div>
        <h1 className="page-title">Revision Tracker</h1>
        <p className="text-sm text-slate-500 mt-1">Spaced repetition: 1 → 3 → 7 → 15 → 30 → 60 days</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Due Today', val: today.length, color: 'danger', icon: AlertCircle },
          { label: 'Next 7 Days', val: upcoming.length, color: 'warning', icon: Calendar },
          { label: 'Weak Topics', val: weak.length, color: 'danger', icon: Brain },
          { label: 'Total Revised', val: history.length, color: 'success', icon: CheckCircle },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <s.icon size={20} className={`mx-auto mb-2 text-${s.color}-600`} />
            <div className={`text-2xl font-bold text-${s.color}-600`}>{s.val}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <select className="input w-auto text-sm" value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
          <option value="">All Subjects</option>
          {GATE_SUBJECTS.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="input w-auto text-sm" value={filterDiff} onChange={e => setFilterDiff(e.target.value)}>
          <option value="">All Difficulties</option>
          {['Easy', 'Medium', 'Hard'].map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto no-scrollbar">
        {tabs.map(t => (
          <button
            key={t.label}
            onClick={() => setTab(t.label)}
            className={`flex-1 text-sm font-medium py-2 px-3 rounded-lg transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 ${
              tab === t.label ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label.split(' ')[0]}
            {t.badge > 0 && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                tab === t.label ? `bg-primary-100 text-primary-700` : 'bg-slate-200 text-slate-600'
              }`}>{t.badge}</span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
      ) : tab === 'All History' ? (
        <div className="card overflow-hidden">
          <h2 className="section-title mb-4">Revision History</h2>
          {history.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <Clock size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No revision history yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {history.slice(0, 50).map((h, i) => (
                <div key={h._id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center text-xs font-bold text-primary-600">
                    R{h.revisionNo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{h.topicName}</div>
                    <div className="text-xs text-slate-500">{h.subjectName}</div>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    <div>{formatDate(h.date)}</div>
                    <div>{h.minutes}min • ⭐{h.confidence}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {currentTab?.data?.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <CheckCircle size={40} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">
                {tab === 'Due Today' ? '🎉 No revisions due today!' :
                 tab === 'Weak Topics' ? '💪 No weak topics!' :
                 'Nothing in next 7 days'}
              </p>
            </div>
          ) : (
            currentTab?.data?.map(topic => (
              <RevisionCard
                key={topic.topicId}
                topic={topic}
                onMarkRevised={loadAll}
                showMarkBtn={tab !== 'Upcoming 7 Days'}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
