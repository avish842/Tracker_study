import { create } from 'zustand';
import { POMODORO } from '../lib/constants';

const useTimerStore = create((set, get) => ({
  // Timer state
  seconds: POMODORO.WORK,
  isRunning: false,
  isPaused: false,
  mode: 'work', // 'work' | 'shortBreak' | 'longBreak'
  sessionsCompleted: 0,
  intervalId: null,

  // Session context
  selectedSubject: null,
  selectedTopic: null,
  currentSessionId: null,

  // Actions
  setSelectedSubject: (subject) => set({ selectedSubject: subject }),
  setSelectedTopic: (topic) => set({ selectedTopic: topic }),
  setCurrentSessionId: (id) => set({ currentSessionId: id }),

  setMode: (mode) => {
    let seconds;
    switch (mode) {
      case 'shortBreak':
        seconds = POMODORO.SHORT_BREAK;
        break;
      case 'longBreak':
        seconds = POMODORO.LONG_BREAK;
        break;
      default:
        seconds = POMODORO.WORK;
    }
    set({ mode, seconds, isRunning: false, isPaused: false });
  },

  start: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);

    const id = setInterval(() => {
      const { seconds, isRunning } = get();
      if (!isRunning) return;
      if (seconds <= 0) {
        get().complete();
        return;
      }
      set({ seconds: seconds - 1 });
    }, 1000);

    set({ isRunning: true, isPaused: false, intervalId: id });
  },

  pause: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({ isRunning: false, isPaused: true, intervalId: null });
  },

  resume: () => {
    get().start();
  },

  stop: () => {
    const { intervalId, mode } = get();
    if (intervalId) clearInterval(intervalId);
    let seconds;
    switch (mode) {
      case 'shortBreak':
        seconds = POMODORO.SHORT_BREAK;
        break;
      case 'longBreak':
        seconds = POMODORO.LONG_BREAK;
        break;
      default:
        seconds = POMODORO.WORK;
    }
    set({
      isRunning: false,
      isPaused: false,
      seconds,
      intervalId: null,
      currentSessionId: null,
    });
  },

  complete: () => {
    const { intervalId, mode, sessionsCompleted } = get();
    if (intervalId) clearInterval(intervalId);

    if (mode === 'work') {
      const newCount = sessionsCompleted + 1;
      const nextMode =
        newCount % POMODORO.SESSIONS_BEFORE_LONG === 0
          ? 'longBreak'
          : 'shortBreak';
      set({
        isRunning: false,
        isPaused: false,
        intervalId: null,
        sessionsCompleted: newCount,
        mode: nextMode,
        seconds:
          nextMode === 'longBreak' ? POMODORO.LONG_BREAK : POMODORO.SHORT_BREAK,
      });
    } else {
      set({
        isRunning: false,
        isPaused: false,
        intervalId: null,
        mode: 'work',
        seconds: POMODORO.WORK,
      });
    }
  },

  reset: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({
      seconds: POMODORO.WORK,
      isRunning: false,
      isPaused: false,
      mode: 'work',
      sessionsCompleted: 0,
      intervalId: null,
      selectedSubject: null,
      selectedTopic: null,
      currentSessionId: null,
    });
  },
}));

export default useTimerStore;
