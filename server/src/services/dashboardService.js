import userRepository from '../repositories/userRepository.js';
import dailyActivityRepository from '../repositories/dailyActivityRepository.js';
import goalRepository from '../repositories/goalRepository.js';
import studySessionRepository from '../repositories/studySessionRepository.js';
import analyticsCacheRepository from '../repositories/analyticsCacheRepository.js';

class DashboardService {
  async getDashboardData(userId) {
    const cacheKey = 'dashboard_data';
    const cached = await analyticsCacheRepository.getCache(userId, cacheKey, 'today');
    if (cached) return cached.data;

    const [user, todayActivity, activeGoals, recentSessions] = await Promise.all([
      userRepository.findById(userId),
      dailyActivityRepository.findOrCreateToday(userId),
      goalRepository.getActiveGoals(userId),
      studySessionRepository.findByUser(userId, { limit: 5 })
    ]);

    const data = {
      user: {
        xp: user.xp,
        level: user.level,
        currentStreak: user.currentStreak,
      },
      today: {
        studyMinutes: todayActivity.studyMinutes,
        topicsCompleted: todayActivity.topicsCompleted,
        xpEarned: todayActivity.xpEarned
      },
      goals: activeGoals.slice(0, 3), // Top 3 active goals
      recentActivity: recentSessions.data
    };

    await analyticsCacheRepository.setCache(userId, cacheKey, 'today', data, 15); // 15 min cache
    return data;
  }
}

export default new DashboardService();
