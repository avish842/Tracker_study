import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { dashboardApi, tasksApi, studyApi as sApi, studyApi } from '../services/api';
import { formatDate, daysFromNow } from '../utils/helpers';
import { CardSkeleton } from '../components/ui/Skeleton';
import ProgressBar from '../components/ui/ProgressBar';
import {
  Clock, BookOpen, FileText, BarChart3, RotateCcw, Briefcase,
  Flame, Target, Trophy, Calendar, CheckSquare, Square, TrendingUp,
  Plus, ChevronRight, Activity, Trash2
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useSettingsContext } from '../context/SettingsContext';

const CHECKLIST_ITEMS = ['Mathematics', 'Core Subject', 'PYQ Practice', 'Revision', 'Aptitude'];

function CircularProgress({ value, size = 160, strokeWidth = 12, label, sublabel }) {
  const r = (size - strokeWidth * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#E2E8F0" strokeWidth={strokeWidth} fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          stroke="url(#progressGrad)" strokeWidth={strokeWidth} fill="none"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        <defs>
          <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-slate-800">{value}%</span>
        <span className="text-xs text-slate-500 font-medium">{label}</span>
        {sublabel && <span className="text-xs text-slate-400">{sublabel}</span>}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, color = 'primary', loading }) {
  const colors = {
    primary: 'bg-primary-50 text-primary-600',
    success: 'bg-success-50 text-success-600',
    warning: 'bg-warning-50 text-warning-600',
    danger: 'bg-danger-50 text-danger-600',
    purple: 'bg-purple-50 text-purple-600',
  };
  return (
    <motion.div className="card hover:shadow-md transition-shadow duration-200" whileHover={{ y: -2 }}>
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon size={18} />
        </div>
      </div>
      {loading ? (
        <div className="mt-3 space-y-1">
          <div className="skeleton h-6 w-16" />
          <div className="skeleton h-3 w-24" />
        </div>
      ) : (
        <div className="mt-3">
          <div className="text-2xl font-bold text-slate-800">{value}</div>
          <div className="text-sm text-slate-500 font-medium">{label}</div>
          {sub && <div className="text-xs text-slate-400 mt-0.5">{sub}</div>}
        </div>
      )}
    </motion.div>
  );
}

function HeatmapCell({ minutes }) {
  const getColor = (m) => {
    if (m === 0) return 'bg-slate-100';
    if (m < 60) return 'bg-primary-100';
    if (m < 120) return 'bg-primary-300';
    if (m < 240) return 'bg-primary-500';
    return 'bg-primary-700';
  };
  return (
    <div
      title={`${Math.round(minutes / 60 * 10) / 10}h`}
      className={`w-3 h-3 rounded-sm ${getColor(minutes)}`}
    />
  );
}

function Heatmap({ data }) {
  const weeks = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }
  return (
    <div className="flex gap-1 overflow-x-auto no-scrollbar">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-1">
          {week.map((day, di) => <HeatmapCell key={di} minutes={day.minutes} />)}
        </div>
      ))}
    </div>
  );
}

const EVENT_COLORS = {
  Revision: 'bg-blue-50 border-blue-200 text-blue-700',
  Mock: 'bg-purple-50 border-purple-200 text-purple-700',
  OA: 'bg-yellow-50 border-yellow-200 text-yellow-700',
  Interview: 'bg-green-50 border-green-200 text-green-700',
};

export default function Dashboard() {
  const { user } = useAuth();
  const { globalSettings: settings } = useSettingsContext();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [newTaskLabel, setNewTaskLabel] = useState('');
  const { addToast } = useToast();

  const loadData = async () => {
    try {
      const [dashRes, tasksRes] = await Promise.all([
        dashboardApi.get(),
        tasksApi.getAll()
      ]);
      setData(dashRes.data);
      setTasks(tasksRes.data);
      setLoading(false);
    } catch (err) {
      addToast('Failed to load dashboard', 'error');
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const isToday = (dateString) => {
    if (!dateString) return false;
    return new Date(dateString).toDateString() === new Date().toDateString();
  };

  const toggleCheck = async (task) => {
    try {
      const currentlyDone = isToday(task.lastCompletedDate);
      const newDate = currentlyDone ? null : new Date();
      await tasksApi.update(task._id, { lastCompletedDate: newDate });
      
      // Optimistic update
      setTasks(tasks.map(t => 
        t._id === task._id ? { ...t, lastCompletedDate: newDate } : t
      ));
    } catch {
      addToast('Failed to update task', 'error');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await tasksApi.delete(taskId);
      setTasks(tasks.filter(t => t._id !== taskId));
    } catch {
      addToast('Failed to delete task', 'error');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskLabel.trim()) return;
    try {
      const res = await tasksApi.create({ label: newTaskLabel.trim() });
      setTasks([...tasks, res.data]);
      setNewTaskLabel('');
    } catch {
      addToast('Failed to create task', 'error');
    }
  };

  if (loading) return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6">
      {/* Hero Section */}
      <motion.div
        className="card bg-gradient-to-br from-primary-600 to-purple-700 text-white border-0"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex flex-col md:flex-row items-center gap-6">
          <CircularProgress value={data?.overallProgress || 0} label="Prepared" sublabel="Overall" />
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 rounded-xl p-4">
              <div className="text-3xl font-bold">{data?.daysToGate || 0}</div>
              <div className="text-xs text-white/70 mt-1">Days to GATE</div>
            </div>
            {settings?.showGoals && (
              <>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-3xl font-bold">{data?.targetScore || 65}</div>
                  <div className="text-xs text-white/70 mt-1">Target Score</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-3xl font-bold">AIR {data?.targetAIR || 500}</div>
                  <div className="text-xs text-white/70 mt-1">Target Rank</div>
                </div>
              </>
            )}
            <div className="bg-white/10 rounded-xl p-3 col-span-2 md:col-span-3">
              <div className="flex justify-between text-xs text-white/70 mb-2">
                <span>Syllabus {data?.syllabusProgress || 0}%</span>
                <span>Revision {data?.revisionProgress || 0}%</span>
                <span>PYQ {data?.pyqProgress || 0}%</span>
                <span>Mock {data?.mockProgress || 0}%</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-1000"
                  style={{ width: `${data?.overallProgress || 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard icon={Clock} label="Study Hours" value={`${data?.totalHours || 0}h`} color="primary" />
        <StatCard icon={FileText} label="PYQ Solved" value={data?.pyqSolved || 0} color="success" />
        <StatCard icon={BarChart3} label="Mock Tests" value={data?.mockCount || 0} color="purple" />
        <StatCard icon={Trophy} label="Avg Score" value={`${data?.avgScore || 0}`} sub="/100" color="warning" />
        <StatCard icon={RotateCcw} label="Revision Due" value={data?.revisionDue || 0} color="danger" />
        <StatCard icon={Briefcase} label="Applied" value={data?.placements?.applied || 0} sub={`${data?.placements?.offers || 0} offers`} color="success" />
      </div>

      {/* Heatmap + Checklist + Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heatmap */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title flex items-center gap-2">
              <Activity size={18} className="text-primary-600" /> Study Heatmap
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Less</span>
              {['bg-slate-100','bg-primary-100','bg-primary-300','bg-primary-500','bg-primary-700'].map(c => (
                <div key={c} className={`w-3 h-3 rounded-sm ${c}`} />
              ))}
              <span>More</span>
            </div>
          </div>
          {data?.heatmapData ? <Heatmap data={data.heatmapData} /> : <div className="text-slate-400 text-sm">No data yet</div>}
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
            <Flame size={16} className="text-warning-600" />
            <span><strong className="text-slate-800">{data?.streak || 0}</strong> day streak</span>
          </div>
        </div>

        {/* Today's Checklist */}
        <div className="card">
          <h2 className="section-title mb-4 flex items-center gap-2">
            <CheckSquare size={18} className="text-primary-600" /> Today's Tasks
          </h2>
          <div className="space-y-2">
            {tasks.map((task) => {
              const done = isToday(task.lastCompletedDate);
              return (
                <div key={task._id} className={`group w-full flex items-center justify-between p-3 rounded-xl transition-colors ${done ? 'bg-success-50' : 'bg-slate-50 hover:bg-slate-100'}`}>
                  <button
                    onClick={() => toggleCheck(task)}
                    className="flex flex-1 items-center gap-3 text-left"
                  >
                    {done
                      ? <CheckSquare size={18} className="text-success-600 shrink-0" />
                      : <Square size={18} className="text-slate-300 shrink-0" />
                    }
                    <span className={`text-sm font-medium ${done ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                      {task.label}
                    </span>
                  </button>
                  <button 
                    onClick={() => handleDeleteTask(task._id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-danger-500 hover:bg-danger-50 rounded-lg transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
          
          <form onSubmit={handleCreateTask} className="mt-4 flex gap-2">
            <input 
              type="text" 
              className="input flex-1 text-sm py-2"
              placeholder="Add new daily task..."
              value={newTaskLabel}
              onChange={(e) => setNewTaskLabel(e.target.value)}
            />
            <button type="submit" disabled={!newTaskLabel.trim()} className="btn-primary p-2 shrink-0">
              <Plus size={18} />
            </button>
          </form>

          <div className="mt-4 text-xs text-slate-400 text-center">
            {tasks.filter(t => isToday(t.lastCompletedDate)).length}/{tasks.length} completed
          </div>
          <ProgressBar
            value={tasks.length ? Math.round((tasks.filter(t => isToday(t.lastCompletedDate)).length / tasks.length) * 100) : 0}
            color="success" size="sm" className="mt-2"
          />
        </div>
      </div>

      {/* Upcoming Timeline */}
      <div className="card">
        <h2 className="section-title mb-4 flex items-center gap-2">
          <Calendar size={18} className="text-primary-600" /> Upcoming Events
        </h2>
        {!data?.upcoming?.length ? (
          <div className="text-center py-8 text-slate-400">
            <Calendar size={32} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">No upcoming events</p>
          </div>
        ) : (
          <div className="space-y-2">
            {data.upcoming.map((ev, i) => (
              <motion.div
                key={i}
                className={`flex items-center gap-3 p-3 rounded-xl border ${EVENT_COLORS[ev.type] || 'bg-slate-50 border-slate-200'}`}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="text-xs font-bold uppercase opacity-70 w-16 shrink-0">{ev.type}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{ev.title}</div>
                  {ev.subject && <div className="text-xs opacity-70">{ev.subject}</div>}
                </div>
                <div className="text-xs font-semibold shrink-0">{daysFromNow(ev.date)}</div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
