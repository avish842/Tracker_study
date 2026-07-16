import BaseRepository from './BaseRepository.js';
import Reminder from '../models/Reminder.js';

class ReminderRepository extends BaseRepository {
  constructor() { super(Reminder); }

  async findDueReminders() {
    return this.model.find({
      scheduledAt: { $lte: new Date() }, status: 'pending', isDeleted: false,
    }).populate('user', 'name email').lean();
  }

  async findByUser(userId, { page, limit, status, type } = {}) {
    const filter = { user: userId };
    if (status) filter.status = status;
    if (type) filter.type = type;
    return this.findAll({ filter, page: page || 1, limit: limit || 20, sort: { scheduledAt: 1 } });
  }

  async markSent(id) {
    return this.update(id, { status: 'sent' });
  }
}

export default new ReminderRepository();
