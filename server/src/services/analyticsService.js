import analyticsCacheRepository from '../repositories/analyticsCacheRepository.js';
import studySessionRepository from '../repositories/studySessionRepository.js';
import dailyActivityRepository from '../repositories/dailyActivityRepository.js';
import userRepository from '../repositories/userRepository.js';
import { calculateTimeDistribution, calculateCategoryDistribution } from '../helpers/analyticsHelpers.js';
import { generateHeatmapData } from '../helpers/heatmapHelper.js';

class AnalyticsService {
  async getStudyHours(userId, period = 'weekly') {
    const cacheKey = `study_hours_${period}`;
    const cached = await analyticsCacheRepository.getCache(userId, cacheKey, period);
    if (cached) return cached.data;

    const sessions = await studySessionRepository.findByUser(userId);
    const data = calculateTimeDistribution(sessions);
    await analyticsCacheRepository.setCache(userId, cacheKey, period, data, 60); // 1 hr cache
    return data;
  }

  async getStreaks(userId) {
    const user = await userRepository.findById(userId);
    return {
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
    };
  }

  async getHeatmap(userId, year) {
    const currentYear = year || new Date().getFullYear();
    const cacheKey = `heatmap_${currentYear}`;
    const cached = await analyticsCacheRepository.getCache(userId, cacheKey, currentYear.toString());
    if (cached) return cached.data;

    const activityData = await dailyActivityRepository.getHeatmapData(userId, currentYear);
    const heatmap = generateHeatmapData(activityData);
    
    await analyticsCacheRepository.setCache(userId, cacheKey, currentYear.toString(), heatmap, 1440); // 24 hr cache
    return heatmap;
  }

  async getCategoryDistribution(userId) {
    const cacheKey = 'category_distribution';
    const cached = await analyticsCacheRepository.getCache(userId, cacheKey, 'all');
    if (cached) return cached.data;

    const sessions = await studySessionRepository.findByUser(userId);
    const data = calculateCategoryDistribution(sessions);
    await analyticsCacheRepository.setCache(userId, cacheKey, 'all', data, 60);
    return data;
  }

  async getProductivityScore(userId) {
    // Simplified productivity score based on recent activity vs historical
    const last7Days = await studySessionRepository.getTotalMinutesByUser(userId, new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
    const previous7Days = await studySessionRepository.getTotalMinutesByUser(
      userId, 
      new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), 
      new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    );
    
    let score = 50; // base score
    if (previous7Days > 0) {
      const ratio = last7Days / previous7Days;
      if (ratio > 1.2) score += 30;
      else if (ratio > 1) score += 15;
      else if (ratio < 0.5) score -= 20;
    } else if (last7Days > 0) {
      score = 80;
    }
    
    return { score: Math.min(100, Math.max(0, score)) };
  }
}

export default new AnalyticsService();
