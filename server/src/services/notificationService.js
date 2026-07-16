import notificationRepository from '../repositories/notificationRepository.js';
import ApiError from '../utils/ApiError.js';

class NotificationService {
  async getAll(userId, query = {}) {
    return notificationRepository.findByUser(userId, query);
  }

  async getUnreadCount(userId) {
    return notificationRepository.getUnreadCount(userId);
  }

  async markRead(userId, id) {
    const notification = await notificationRepository.findById(id);
    if (!notification || notification.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Notification not found');
    }
    return notificationRepository.markRead(id);
  }

  async markAllRead(userId) {
    return notificationRepository.markAllRead(userId);
  }
}

export default new NotificationService();
