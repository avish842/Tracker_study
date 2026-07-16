import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Square, RotateCcw, Coffee, BookOpen, Timer as TimerIcon, CheckCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import useTimerStore from '../store/timerStore';
import { useSubjects } from '../hooks/useQueryHooks';
import { useCreateStudySession, useEndStudySession } from '../hooks/useQueryHooks';
import { formatTimerDisplay } from '../lib/utils';
import { ANIMATION, POMODORO } from '../lib/constants';

export default function StudyTimer() {
  const {
    seconds, isRunning, isPaused, mode, sessionsCompleted,
    selectedSubject, selectedTopic, setSelectedSubject, setSelectedTopic,
    start, pause, resume, stop, setMode, reset, setCurrentSessionId, currentSessionId,
  } = useTimerStore();

  const { data: subjectsData } = useSubjects();
  const createSession = useCreateStudySession();
  const endSession = useEndStudySession();

  const subjects = subjectsData?.data?.data || subjectsData?.data || [];

  const totalSeconds = mode === 'work' ? POMODORO.WORK : mode === 'shortBreak' ? POMODORO.SHORT_BREAK : POMODORO.LONG_BREAK;
  const progressPercent = ((totalSeconds - seconds) / totalSeconds) * 100;

  const handleStart = () => {
    if (mode === 'work' && !currentSessionId) {
      createSession.mutate(
        { subject: selectedSubject, topic: selectedTopic, type: 'pomodoro' },
        {
          onSuccess: (res) => {
            const sessionId = res?.data?.data?._id || res?.data?._id;
            if (sessionId) setCurrentSessionId(sessionId);
            start();
          },
        }
      );
    } else {
      start();
    }
  };

  const handleStop = () => {
    if (currentSessionId) {
      endSession.mutate({ id: currentSessionId, duration: totalSeconds - seconds });
    }
    stop();
  };

  const modeConfig = {
    work: { label: 'Focus', color: 'from-indigo-500 to-violet-500', textColor: 'text-indigo-400', icon: BookOpen },
    shortBreak: { label: 'Short Break', color: 'from-emerald-500 to-teal-500', textColor: 'text-emerald-400', icon: Coffee },
    longBreak: { label: 'Long Break', color: 'from-amber-500 to-orange-500', textColor: 'text-amber-400', icon: Coffee },
  };

  const current = modeConfig[mode];
  const circumference = 2 * Math.PI * 140;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-100">Study Timer</h1>
        <p className="text-sm text-slate-400 mt-1">Stay focused with the Pomodoro technique</p>
      </div>

      {/* Mode Selector */}
      <div className="flex justify-center gap-2">
        {Object.entries(modeConfig).map(([key, cfg]) => (
          <button
            key={key}
            onClick={() => !isRunning && setMode(key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              mode === key
                ? `bg-gradient-to-r ${cfg.color} text-white shadow-lg`
                : 'glass text-slate-400 hover:text-slate-200'
            }`}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      {/* Timer Circle */}
      <div className="flex justify-center">
        <div className="relative w-80 h-80">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 300 300">
            <circle cx="150" cy="150" r="140" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" />
            <motion.circle
              cx="150" cy="150" r="140"
              stroke="url(#timerGradient)"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={mode === 'work' ? '#6366f1' : mode === 'shortBreak' ? '#10b981' : '#f59e0b'} />
                <stop offset="100%" stopColor={mode === 'work' ? '#8b5cf6' : mode === 'shortBreak' ? '#14b8a6' : '#f97316'} />
              </linearGradient>
            </defs>
          </svg>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <current.icon className={`w-6 h-6 ${current.textColor} mb-2`} />
            <span className="text-5xl font-bold text-slate-100 font-mono tracking-wider">
              {formatTimerDisplay(seconds)}
            </span>
            <span className={`text-sm font-medium ${current.textColor} mt-2`}>{current.label}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-3">
        {!isRunning && !isPaused ? (
          <Button size="lg" icon={Play} onClick={handleStart} isLoading={createSession.isPending}>
            Start Focus
          </Button>
        ) : isRunning ? (
          <Button size="lg" variant="secondary" icon={Pause} onClick={pause}>Pause</Button>
        ) : (
          <Button size="lg" icon={Play} onClick={resume}>Resume</Button>
        )}
        {(isRunning || isPaused) && (
          <Button size="lg" variant="danger" icon={Square} onClick={handleStop}>Stop</Button>
        )}
        <Button size="icon" variant="ghost" onClick={reset}><RotateCcw className="w-5 h-5" /></Button>
      </div>

      {/* Subject Picker + Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
        <Card hover={false}>
          <h3 className="font-semibold text-slate-100 mb-3 text-sm">Study Context</h3>
          <Select
            label="Subject"
            value={selectedSubject || ''}
            onChange={(e) => setSelectedSubject(e.target.value || null)}
            options={[{ value: '', label: 'Select subject (optional)' }, ...subjects.map((s) => ({ value: s._id, label: s.name }))]}
          />
        </Card>

        <Card hover={false}>
          <h3 className="font-semibold text-slate-100 mb-3 text-sm">Session Stats</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Sessions Completed</span>
              <span className="font-semibold text-slate-100">{sessionsCompleted}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Until Long Break</span>
              <span className="font-semibold text-slate-100">
                {POMODORO.SESSIONS_BEFORE_LONG - (sessionsCompleted % POMODORO.SESSIONS_BEFORE_LONG)}
              </span>
            </div>
            <div className="flex gap-1.5 mt-2">
              {[...Array(POMODORO.SESSIONS_BEFORE_LONG)].map((_, i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full ${
                    i < (sessionsCompleted % POMODORO.SESSIONS_BEFORE_LONG) ? 'bg-indigo-500' : 'bg-white/5'
                  }`}
                />
              ))}
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
