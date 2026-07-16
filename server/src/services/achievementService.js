import achievementRepository from '../repositories/achievementRepository.js';
import userRepository from '../repositories/userRepository.js';
import notificationRepository from '../repositories/notificationRepository.js';
import { BADGES } from '../constants/badges.js';
import logger from '../config/logger.js';

class AchievementService {
  async getUserAchievements(userId) {
    return achievementRepository.findByUser(userId);
  }

  async checkAndUnlock(userId, metric, value) {
    // This is a simplified example. In a real app, you'd check against a matrix of badges.
    const unlocked = [];

    for (const [key, badge] of Object.entries(BADGES)) {
      if (badge.metric === metric && value >= badge.threshold) {
        const hasBadge = await achievementRepository.hasBadge(userId, key);
        if (!hasBadge) {
          const achievement = await achievementRepository.unlock({
            user: userId,
            badge: key,
            name: badge.name,
            description: badge.description,
            icon: badge.icon,
            xpAwarded: badge.xp,
            category: badge.category,
            unlockedAt: new Date(),
          });

          await userRepository.addXp(userId, badge.xp);
          
          await notificationRepository.create({
            user: userId,
            type: 'achievement',
            title: 'Achievement Unlocked!',
            message: `You unlocked the ${badge.name} badge and earned ${badge.xp} XP!`,
            relatedModel: 'Achievement',
            relatedId: achievement._id,
          });

          unlocked.push(achievement);
          logger.info(`Achievement unlocked: ${key} for user ${userId}`);
        }
      }
    }
    
    return unlocked;
  }
}

export default new AchievementService();
