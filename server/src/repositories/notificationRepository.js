import BaseRepository from './BaseRepository.js';
import Notification from '../models/Notification.js';

class NotificationRepository extends BaseRepository {
  constructor() { super(Notification); }

  async findByUser(userId, { page, limit, isRead, type } = {}) {
    const filter = { user: userId };
    if (isRead !== undefined) filter.isRead = isRead;
    if (type) filter.type = type;
    return this.findAll({ filter, page: page || 1, limit: limit || 20, sort: { createdAt: -1 } });
  }

  async markRead(id) {
    return this.update(id, { isRead: true });
  }

  async markAllRead(userId) {
    return this.model.updateMany({ user: userId, isRead: false }, { $set: { isRead: true } });
  }

  async getUnreadCount(userId) {
    return this.count({ user: userId, isRead: false });
  }
}

export default new NotificationRepository();
