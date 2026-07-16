import BaseRepository from './BaseRepository.js';
import AnalyticsCache from '../models/AnalyticsCache.js';

class AnalyticsCacheRepository extends BaseRepository {
  constructor() { super(AnalyticsCache); }

  async getCache(userId, type, period) {
    return this.model.findOne({
      user: userId, type, period, expiresAt: { $gt: new Date() }, isDeleted: false,
    }).lean();
  }

  async setCache(userId, type, period, data, ttlMinutes = 60) {
    const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);
    return this.model.findOneAndUpdate(
      { user: userId, type, period },
      { $set: { data, expiresAt } },
      { upsert: true, new: true }
    );
  }

  async invalidateCache(userId, type) {
    return this.model.deleteMany({ user: userId, type });
  }

  async clearExpired() {
    return this.model.deleteMany({ expiresAt: { $lt: new Date() } });
  }
}

export default new AnalyticsCacheRepository();
