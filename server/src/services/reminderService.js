import reminderRepository from '../repositories/reminderRepository.js';
import notificationRepository from '../repositories/notificationRepository.js';
import ApiError from '../utils/ApiError.js';
import logger from '../config/logger.js';

class ReminderService {
  async create(userId, data) {
    return reminderRepository.create({ ...data, user: userId });
  }

  async getAll(userId, query = {}) {
    return reminderRepository.findByUser(userId, query);
  }

  async getById(userId, id) {
    const reminder = await reminderRepository.findById(id);
    if (!reminder || reminder.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Reminder not found');
    }
    return reminder;
  }

  async update(userId, id, data) {
    const reminder = await reminderRepository.findById(id);
    if (!reminder || reminder.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Reminder not found');
    }
    return reminderRepository.update(id, data);
  }

  async delete(userId, id) {
    const reminder = await reminderRepository.findById(id);
    if (!reminder || reminder.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Reminder not found');
    }
    return reminderRepository.softDelete(id);
  }

  async processDueReminders() {
    const dueReminders = await reminderRepository.findDueReminders();
    for (const reminder of dueReminders) {
      await notificationRepository.create({
        user: reminder.user._id,
        type: 'reminder',
        title: reminder.title,
        message: reminder.message || 'You have a reminder!',
        relatedModel: reminder.relatedModel,
        relatedId: reminder.relatedId,
      });
      await reminderRepository.markSent(reminder._id);
      logger.info(`Reminder sent: ${reminder._id} to user ${reminder.user._id}`);
    }
    return dueReminders.length;
  }
}

export default new ReminderService();
