import React, { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useGoals } from '../hooks/useQueryHooks';
import { useRevisions } from '../hooks/useQueryHooks';
import { ANIMATION } from '../lib/constants';

const localizer = momentLocalizer(moment);

export default function CalendarPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [form, setForm] = useState({ title: '', type: 'study', date: '' });

  const { data: goalsData } = useGoals();
  const { data: revisionsData } = useRevisions();

  const goals = goalsData?.data?.data || goalsData?.data || [];
  const revisions = revisionsData?.data?.data || revisionsData?.data || [];

  const events = useMemo(() => {
    const items = [];
    goals.forEach((g) => {
      if (g.deadline) {
        items.push({
          id: `goal-${g._id}`,
          title: `🎯 ${g.title}`,
          start: new Date(g.deadline),
          end: new Date(g.deadline),
          allDay: true,
          type: 'goal',
        });
      }
    });
    revisions.forEach((r) => {
      if (r.nextReviewDate) {
        items.push({
          id: `rev-${r._id}`,
          title: `📖 ${r.topic?.name || 'Review'}`,
          start: new Date(r.nextReviewDate),
          end: new Date(r.nextReviewDate),
          allDay: true,
          type: 'revision',
        });
      }
    });
    return items;
  }, [goals, revisions]);

  const handleSelectSlot = useCallback(({ start }) => {
    setSelectedSlot(start);
    setForm({ ...form, date: moment(start).format('YYYY-MM-DD') });
    setShowModal(true);
  }, [form]);

  const eventStyleGetter = (event) => {
    const colors = {
      goal: { backgroundColor: 'rgba(99, 102, 241, 0.3)', borderColor: '#6366f1' },
      revision: { backgroundColor: 'rgba(16, 185, 129, 0.3)', borderColor: '#10b981' },
      study: { backgroundColor: 'rgba(139, 92, 246, 0.3)', borderColor: '#8b5cf6' },
      exam: { backgroundColor: 'rgba(239, 68, 68, 0.3)', borderColor: '#ef4444' },
    };
    const c = colors[event.type] || colors.study;
    return {
      style: {
        ...c,
        borderLeft: `3px solid ${c.borderColor}`,
        borderRadius: '6px',
        color: '#f1f5f9',
        fontSize: '12px',
        padding: '2px 6px',
      },
    };
  };

  const CustomToolbar = ({ onNavigate, label }) => (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <button onClick={() => onNavigate('PREV')} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button onClick={() => onNavigate('NEXT')} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
          <ChevronRight className="w-4 h-4" />
        </button>
        <button onClick={() => onNavigate('TODAY')} className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
          Today
        </button>
      </div>
      <h2 className="text-lg font-semibold text-slate-100">{label}</h2>
      <div />
    </div>
  );

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Calendar</h1>
          <p className="text-sm text-slate-400 mt-1">View your schedule, deadlines, and revisions</p>
        </div>
        <Button icon={Plus} onClick={() => setShowModal(true)}>Add Event</Button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4">
        {[
          { label: 'Goals', color: 'bg-indigo-500' },
          { label: 'Revisions', color: 'bg-emerald-500' },
          { label: 'Study', color: 'bg-violet-500' },
          { label: 'Exams', color: 'bg-red-500' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-2 text-xs text-slate-400">
            <div className={`w-3 h-3 rounded-full ${l.color}`} />
            <span>{l.label}</span>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <Card className="!p-4" hover={false}>
        <div className="min-h-[600px]">
          <BigCalendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 600 }}
            selectable
            onSelectSlot={handleSelectSlot}
            eventPropGetter={eventStyleGetter}
            components={{ toolbar: CustomToolbar }}
            views={['month', 'week', 'day']}
          />
        </div>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Event">
        <form onSubmit={(e) => { e.preventDefault(); setShowModal(false); }} className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Event title" required />
          <Select label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
            options={[
              { value: 'study', label: 'Study Session' },
              { value: 'revision', label: 'Revision' },
              { value: 'exam', label: 'Exam' },
              { value: 'goal', label: 'Goal Deadline' },
            ]}
          />
          <Input label="Date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button type="submit" className="flex-1">Add Event</Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
