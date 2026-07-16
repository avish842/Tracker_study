/**
 * Notification type constants
 */
export const NOTIFICATION_TYPES = {
  REMINDER: 'reminder',
  ACHIEVEMENT: 'achievement',
  STREAK: 'streak',
  GOAL: 'goal',
  SYSTEM: 'system',
  REVISION_DUE: 'revision_due',
  DEADLINE_APPROACHING: 'deadline_approaching',
  GOAL_COMPLETED: 'goal_completed',
  LEVEL_UP: 'level_up',
  STREAK_AT_RISK: 'streak_at_risk',
  DAILY_SUMMARY: 'daily_summary',
  WEEKLY_SUMMARY: 'weekly_summary',
};

export const NOTIFICATION_TYPE_LIST = Object.values(NOTIFICATION_TYPES);

export default NOTIFICATION_TYPES;
