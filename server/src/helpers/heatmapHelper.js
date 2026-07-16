import {
  startOfDay,
  subDays,
  eachDayOfInterval,
  format,
} from 'date-fns';

/**
 * Generate heatmap data for the last 365 days
 * @param {Array} dailyActivities - Array of DailyActivity documents
 * @param {number} days - Number of days to include (default 365)
 * @returns {Array} Array of { date, count, level, studyMinutes }
 */
export const generateHeatmapData = (dailyActivities, days = 365) => {
  const endDate = new Date();
  const startDate = subDays(endDate, days - 1);

  // Create a map of date -> activity for O(1) lookup
  const activityMap = new Map();
  dailyActivities.forEach((activity) => {
    const dateKey = format(new Date(activity.date), 'yyyy-MM-dd');
    activityMap.set(dateKey, {
      studyMinutes: activity.studyMinutes || 0,
      sessionsCount: activity.sessionsCount || 0,
      topicsCompleted: activity.topicsCompleted || 0,
      xpEarned: activity.xpEarned || 0,
    });
  });

  // Generate array for all days in range
  const allDays = eachDayOfInterval({ start: startOfDay(startDate), end: startOfDay(endDate) });

  return allDays.map((day) => {
    const dateKey = format(day, 'yyyy-MM-dd');
    const activity = activityMap.get(dateKey);

    const studyMinutes = activity?.studyMinutes || 0;
    const level = calculateHeatmapLevel(studyMinutes);

    return {
      date: dateKey,
      count: studyMinutes,
      level,
      studyMinutes,
      sessionsCount: activity?.sessionsCount || 0,
      topicsCompleted: activity?.topicsCompleted || 0,
      xpEarned: activity?.xpEarned || 0,
    };
  });
};

/**
 * Calculate heatmap intensity level based on study minutes
 * @param {number} studyMinutes - Total study minutes for the day
 * @returns {number} Level 0-4 (0=none, 1=low, 2=medium, 3=high, 4=very-high)
 */
export const calculateHeatmapLevel = (studyMinutes) => {
  if (studyMinutes === 0) return 0;
  if (studyMinutes <= 30) return 1;
  if (studyMinutes <= 60) return 2;
  if (studyMinutes <= 120) return 3;
  return 4;
};

/**
 * Get weekly summary from heatmap data
 * @param {Array} heatmapData - Generated heatmap data
 * @returns {Array} Weekly summaries
 */
export const getWeeklySummary = (heatmapData) => {
  const weeks = [];
  let currentWeek = {
    startDate: null,
    endDate: null,
    totalMinutes: 0,
    activeDays: 0,
    days: [],
  };

  heatmapData.forEach((day, index) => {
    if (index % 7 === 0 && index > 0) {
      currentWeek.endDate = heatmapData[index - 1].date;
      weeks.push({ ...currentWeek });
      currentWeek = {
        startDate: day.date,
        endDate: null,
        totalMinutes: 0,
        activeDays: 0,
        days: [],
      };
    }

    if (!currentWeek.startDate) {
      currentWeek.startDate = day.date;
    }

    currentWeek.totalMinutes += day.studyMinutes;
    if (day.studyMinutes > 0) currentWeek.activeDays++;
    currentWeek.days.push(day);
  });

  // Push last incomplete week
  if (currentWeek.days.length > 0) {
    currentWeek.endDate = currentWeek.days[currentWeek.days.length - 1].date;
    weeks.push(currentWeek);
  }

  return weeks;
};

/**
 * Get monthly activity summary
 * @param {Array} heatmapData - Generated heatmap data
 * @returns {object} Monthly aggregated data
 */
export const getMonthlySummary = (heatmapData) => {
  const months = {};

  heatmapData.forEach((day) => {
    const monthKey = day.date.substring(0, 7); // yyyy-MM

    if (!months[monthKey]) {
      months[monthKey] = {
        month: monthKey,
        totalMinutes: 0,
        activeDays: 0,
        totalSessions: 0,
        totalXP: 0,
      };
    }

    months[monthKey].totalMinutes += day.studyMinutes;
    months[monthKey].totalSessions += day.sessionsCount;
    months[monthKey].totalXP += day.xpEarned;
    if (day.studyMinutes > 0) months[monthKey].activeDays++;
  });

  return Object.values(months);
};

export default {
  generateHeatmapData,
  calculateHeatmapLevel,
  getWeeklySummary,
  getMonthlySummary,
};
