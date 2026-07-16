import BaseRepository from './BaseRepository.js';
import Achievement from '../models/Achievement.js';

class AchievementRepository extends BaseRepository {
  constructor() { super(Achievement); }

  async findByUser(userId) {
    return this.model.find({ user: userId, isDeleted: false }).sort({ unlockedAt: -1 }).lean();
  }

  async hasBadge(userId, badge) {
    return this.exists({ user: userId, badge });
  }

  async unlock(data) {
    return this.create(data);
  }
}

export default new AchievementRepository();
