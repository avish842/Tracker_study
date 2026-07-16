import {
  startOfDay,
  differenceInCalendarDays,
  subDays,
  isYesterday,
  isToday,
} from 'date-fns';

/**
 * Calculate current streak from daily activity records
 * @param {Array} activities - Array of DailyActivity documents sorted by date desc
 * @returns {object} { currentStreak, longestStreak }
 */
export const calculateStreak = (activities) => {
  if (!activities || activities.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  let isCurrentStreakActive = true;

  // Sort by date descending
  const sortedActivities = [...activities].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const today = startOfDay(new Date());

  for (let i = 0; i < sortedActivities.length; i++) {
    const activityDate = startOfDay(new Date(sortedActivities[i].date));
    const hasStudied = sortedActivities[i].studyMinutes > 0;

    if (!hasStudied) continue;

    if (i === 0) {
      // First activity: check if it's today or yesterday
      const daysDiff = differenceInCalendarDays(today, activityDate);

      if (daysDiff <= 1) {
        tempStreak = 1;
        isCurrentStreakActive = true;
      } else {
        isCurrentStreakActive = false;
        tempStreak = 1;
      }
    } else {
      // Find previous valid activity
      const prevActivity = sortedActivities
        .slice(0, i)
        .reverse()
        .find((a) => a.studyMinutes > 0);

      if (prevActivity) {
        const prevDate = startOfDay(new Date(prevActivity.date));
        const gap = differenceInCalendarDays(prevDate, activityDate);

        if (gap === 1) {
          tempStreak++;
        } else {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
          isCurrentStreakActive = false;
        }
      }
    }
  }

  longestStreak = Math.max(longestStreak, tempStreak);

  if (isCurrentStreakActive) {
    currentStreak = tempStreak;
  }

  return { currentStreak, longestStreak };
};

/**
 * Check if user studied today
 * @param {Date} lastActivityDate - Date of last activity
 * @returns {boolean}
 */
export const hasStudiedToday = (lastActivityDate) => {
  if (!lastActivityDate) return false;
  return isToday(new Date(lastActivityDate));
};

/**
 * Check if streak is at risk (user hasn't studied today but studied yesterday)
 * @param {Date} lastActivityDate - Date of last activity
 * @returns {boolean}
 */
export const isStreakAtRisk = (lastActivityDate) => {
  if (!lastActivityDate) return false;
  return isYesterday(new Date(lastActivityDate));
};

/**
 * Get streak milestones that should trigger notifications/badges
 * @param {number} streak - Current streak count
 * @returns {number|null} Milestone if reached, null otherwise
 */
export const getStreakMilestone = (streak) => {
  const milestones = [3, 7, 14, 30, 60, 100, 365];
  return milestones.includes(streak) ? streak : null;
};

export default {
  calculateStreak,
  hasStudiedToday,
  isStreakAtRisk,
  getStreakMilestone,
};
