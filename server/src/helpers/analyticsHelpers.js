import {
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  subDays,
  subWeeks,
  subMonths,
  eachDayOfInterval,
  format,
} from 'date-fns';

/**
 * Get date range for a period type
 * @param {string} period - Period (today/week/month/custom)
 * @param {Date} from - Custom start date
 * @param {Date} to - Custom end date
 * @returns {object} { start, end }
 */
export const getDateRange = (period, from, to) => {
  const now = new Date();

  switch (period) {
    case 'today':
      return { start: startOfDay(now), end: endOfDay(now) };
    case 'yesterday':
      return {
        start: startOfDay(subDays(now, 1)),
        end: endOfDay(subDays(now, 1)),
      };
    case 'week':
      return { start: startOfWeek(now, { weekStartsOn: 1 }), end: endOfWeek(now, { weekStartsOn: 1 }) };
    case 'last_week':
      return {
        start: startOfWeek(subWeeks(now, 1), { weekStartsOn: 1 }),
        end: endOfWeek(subWeeks(now, 1), { weekStartsOn: 1 }),
      };
    case 'month':
      return { start: startOfMonth(now), end: endOfMonth(now) };
    case 'last_month':
      return {
        start: startOfMonth(subMonths(now, 1)),
        end: endOfMonth(subMonths(now, 1)),
      };
    case 'last_7_days':
      return { start: startOfDay(subDays(now, 6)), end: endOfDay(now) };
    case 'last_30_days':
      return { start: startOfDay(subDays(now, 29)), end: endOfDay(now) };
    case 'last_90_days':
      return { start: startOfDay(subDays(now, 89)), end: endOfDay(now) };
    case 'custom':
      return {
        start: from ? startOfDay(new Date(from)) : startOfDay(subDays(now, 29)),
        end: to ? endOfDay(new Date(to)) : endOfDay(now),
      };
    default:
      return { start: startOfDay(subDays(now, 6)), end: endOfDay(now) };
  }
};

/**
 * Calculate productivity score based on study data
 * @param {object} data - Study data for the period
 * @param {number} data.studyMinutes - Total study minutes
 * @param {number} data.sessionsCount - Number of sessions
 * @param {number} data.topicsCompleted - Topics completed
 * @param {number} data.goalsCompleted - Goals completed
 * @param {number} data.targetMinutes - Target study minutes (default 120)
 * @returns {number} Productivity score (0-100)
 */
export const calculateProductivityScore = (data) => {
  const {
    studyMinutes = 0,
    sessionsCount = 0,
    topicsCompleted = 0,
    goalsCompleted = 0,
    targetMinutes = 120,
  } = data;

  // Time component (40% weight)
  const timeScore = Math.min(100, (studyMinutes / targetMinutes) * 100) * 0.4;

  // Session consistency (20% weight)
  const sessionScore = Math.min(100, (sessionsCount / 3) * 100) * 0.2;

  // Topic completion (25% weight)
  const topicScore = Math.min(100, (topicsCompleted / 2) * 100) * 0.25;

  // Goal completion (15% weight)
  const goalScore = Math.min(100, (goalsCompleted / 1) * 100) * 0.15;

  return Math.round(timeScore + sessionScore + topicScore + goalScore);
};

/**
 * Aggregate study time by subject
 * @param {Array} sessions - Array of study session documents
 * @returns {Array} Aggregated data per subject
 */
export const aggregateBySubject = (sessions) => {
  const subjectMap = new Map();

  sessions.forEach((session) => {
    const subjectId = session.subject?._id?.toString() || session.subject?.toString();
    const subjectName = session.subject?.name || 'Unknown';

    if (!subjectMap.has(subjectId)) {
      subjectMap.set(subjectId, {
        subject: subjectId,
        name: subjectName,
        totalMinutes: 0,
        sessionsCount: 0,
        xpEarned: 0,
      });
    }

    const entry = subjectMap.get(subjectId);
    entry.totalMinutes += session.duration || 0;
    entry.sessionsCount += 1;
    entry.xpEarned += session.xpEarned || 0;
  });

  return Array.from(subjectMap.values()).sort((a, b) => b.totalMinutes - a.totalMinutes);
};

/**
 * Calculate daily average for a metric
 * @param {number} total - Total value
 * @param {number} days - Number of days
 * @returns {number} Daily average
 */
export const calculateDailyAverage = (total, days) => {
  if (days === 0) return 0;
  return Math.round((total / days) * 10) / 10;
};

/**
 * Generate time-of-day distribution data
 * @param {Array} sessions - Study sessions with startTime
 * @returns {Array} Distribution by hour
 */
export const calculateTimeDistribution = (sessions) => {
  const hours = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    label: `${i.toString().padStart(2, '0')}:00`,
    sessions: 0,
    totalMinutes: 0,
  }));

  sessions.forEach((session) => {
    const hour = new Date(session.startTime).getHours();
    hours[hour].sessions += 1;
    hours[hour].totalMinutes += session.duration || 0;
  });

  return hours;
};

/**
 * Generate category distribution data
 * @param {Array} sessions - Study sessions populated with subject.category
 * @returns {Array} Distribution by category
 */
export const calculateCategoryDistribution = (sessions) => {
  const categoryMap = new Map();

  sessions.forEach((session) => {
    const catId =
      session.subject?.category?._id?.toString() ||
      session.subject?.category?.toString() ||
      'uncategorized';
    const catName = session.subject?.category?.name || 'Uncategorized';
    const catColor = session.subject?.category?.color || '#6B7280';

    if (!categoryMap.has(catId)) {
      categoryMap.set(catId, {
        category: catId,
        name: catName,
        color: catColor,
        totalMinutes: 0,
        sessionsCount: 0,
      });
    }

    const entry = categoryMap.get(catId);
    entry.totalMinutes += session.duration || 0;
    entry.sessionsCount += 1;
  });

  return Array.from(categoryMap.values()).sort((a, b) => b.totalMinutes - a.totalMinutes);
};

export default {
  getDateRange,
  calculateProductivityScore,
  aggregateBySubject,
  calculateDailyAverage,
  calculateTimeDistribution,
  calculateCategoryDistribution,
};
