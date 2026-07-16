import dailyActivityRepository from '../repositories/dailyActivityRepository.js';
import ApiError from '../utils/ApiError.js';
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, subDays } from 'date-fns';

class DailyActivityService {
  async getDailyStats(userId, date) {
    const queryDate = date ? new Date(date) : new Date();
    queryDate.setHours(0, 0, 0, 0);
    
    let activity = await dailyActivityRepository.findOne({ user: userId, date: queryDate });
    if (!activity) {
      activity = await dailyActivityRepository.findOrCreateToday(userId);
    }
    return activity;
  }

  async getWeeklySummary(userId, date = new Date()) {
    const start = startOfWeek(new Date(date), { weekStartsOn: 1 }); // Monday
    const end = endOfWeek(new Date(date), { weekStartsOn: 1 });
    
    const activities = await dailyActivityRepository.getRange(userId, start, end);
    
    return this._aggregateSummary(activities);
  }

  async getMonthlySummary(userId, date = new Date()) {
    const start = startOfMonth(new Date(date));
    const end = endOfMonth(new Date(date));
    
    const activities = await dailyActivityRepository.getRange(userId, start, end);
    
    return this._aggregateSummary(activities);
  }

  _aggregateSummary(activities) {
    const summary = {
      totalStudyMinutes: 0,
      totalTopicsCompleted: 0,
      totalSessions: 0,
      totalXpEarned: 0,
      activeDays: 0,
      dailyBreakdown: activities
    };

    activities.forEach(activity => {
      summary.totalStudyMinutes += activity.studyMinutes;
      summary.totalTopicsCompleted += activity.topicsCompleted;
      summary.totalSessions += activity.sessionsCount;
      summary.totalXpEarned += activity.xpEarned;
      if (activity.studyMinutes > 0) summary.activeDays += 1;
    });

    return summary;
  }
}

export default new DailyActivityService();
