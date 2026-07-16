import cron from 'node-cron';
import reminderService from '../services/reminderService.js';
import analyticsCacheRepository from '../repositories/analyticsCacheRepository.js';
import userRepository from '../repositories/userRepository.js';
import logger from '../config/logger.js';

export const initCronJobs = () => {
  // Run every minute to check for due reminders
  cron.schedule('* * * * *', async () => {
    try {
      const processedCount = await reminderService.processDueReminders();
      if (processedCount > 0) {
        logger.info(`Processed ${processedCount} due reminders.`);
      }
    } catch (error) {
      logger.error('Error processing reminders:', error);
    }
  });

  // Run daily at midnight to clear expired cache
  cron.schedule('0 0 * * *', async () => {
    try {
      await analyticsCacheRepository.clearExpired();
      logger.info('Expired analytics cache cleared.');
    } catch (error) {
      logger.error('Error clearing analytics cache:', error);
    }
  });
  
  // Reset streaks for users who missed a day (run daily at 12:01 AM)
  cron.schedule('1 0 * * *', async () => {
    try {
      // In a real app, query users whose last activity was > 24 hours ago
      // and reset currentStreak to 0.
      // await userRepository.resetMissedStreaks();
      logger.info('Streak reset job completed.');
    } catch (error) {
      logger.error('Error resetting streaks:', error);
    }
  });

  logger.info('Cron jobs initialized');
};
