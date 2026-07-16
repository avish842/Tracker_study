export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const ROUTES = {
  HOME: '/',
  AUTH: '/auth',
  DASHBOARD: '/dashboard',
  CATEGORIES: '/categories',
  SUBJECTS: '/subjects',
  SUBJECT_DETAIL: '/subjects/:id',
  SKILLS: '/skills',
  TOPICS: '/topics/:id',
  STUDY_TIMER: '/timer',
  DAILY_LOGS: '/daily-logs',
  CALENDAR: '/calendar',
  ANALYTICS: '/analytics',
  GOALS: '/goals',
  REVISION: '/revision',
  NOTES: '/notes',
  NOTE_EDITOR: '/notes/:id',
  RESOURCES: '/resources',
  ACHIEVEMENTS: '/achievements',
  SETTINGS: '/settings',
  PROFILE: '/profile',
  NOTIFICATIONS: '/notifications',
};

export const NAV_ITEMS = [
  { label: 'Dashboard', path: ROUTES.DASHBOARD, icon: 'LayoutDashboard' },
  { label: 'Categories', path: ROUTES.CATEGORIES, icon: 'FolderKanban' },
  { label: 'Subjects', path: ROUTES.SUBJECTS, icon: 'BookOpen' },
  { label: 'Skills', path: ROUTES.SKILLS, icon: 'Zap' },
  { label: 'Study Timer', path: ROUTES.STUDY_TIMER, icon: 'Timer' },
  { label: 'Daily Logs', path: ROUTES.DAILY_LOGS, icon: 'CalendarDays' },
  { label: 'Calendar', path: ROUTES.CALENDAR, icon: 'Calendar' },
  { label: 'Analytics', path: ROUTES.ANALYTICS, icon: 'BarChart3' },
  { label: 'Goals', path: ROUTES.GOALS, icon: 'Target' },
  { label: 'Revision', path: ROUTES.REVISION, icon: 'RefreshCcw' },
  { label: 'Notes', path: ROUTES.NOTES, icon: 'FileText' },
  { label: 'Resources', path: ROUTES.RESOURCES, icon: 'Link2' },
  { label: 'Achievements', path: ROUTES.ACHIEVEMENTS, icon: 'Trophy' },
];

export const POMODORO = {
  WORK: 25 * 60,
  SHORT_BREAK: 5 * 60,
  LONG_BREAK: 15 * 60,
  SESSIONS_BEFORE_LONG: 4,
};

export const QUALITY_LABELS = {
  0: 'Completely forgot',
  1: 'Barely remembered',
  2: 'Remembered with difficulty',
  3: 'Remembered with effort',
  4: 'Remembered easily',
  5: 'Perfect recall',
};

export const GOAL_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  FAILED: 'failed',
};

export const NOTIFICATION_TYPES = {
  ACHIEVEMENT: 'achievement',
  REMINDER: 'reminder',
  GOAL: 'goal',
  REVISION: 'revision',
  STREAK: 'streak',
};

export const PAGE_SIZES = [10, 25, 50, 100];

export const CHART_COLORS = [
  '#6366f1', '#8b5cf6', '#06b6d4', '#10b981',
  '#f59e0b', '#ef4444', '#ec4899', '#14b8a6',
  '#0ea5e9', '#f97316',
];

export const ANIMATION = {
  pageTransition: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3, ease: 'easeInOut' },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.3 },
  },
  slideUp: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  stagger: {
    animate: { transition: { staggerChildren: 0.05 } },
  },
  staggerItem: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  },
};
