import BaseRepository from './BaseRepository.js';
import Subject from '../models/Subject.js';

class SubjectRepository extends BaseRepository {
  constructor() { super(Subject); }

  async findByUser(userId, { page, limit, sort, category, status, search } = {}) {
    const filter = { user: userId };
    if (category) filter.category = category;
    if (status) filter.status = status;
    if (search) filter.$or = [
      { name: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') },
    ];
    return this.findAll({
      filter,
      sort: sort || { createdAt: -1 },
      page: page || 1,
      limit: limit || 20,
      populate: [{ path: 'category', select: 'name color icon' }],
    });
  }

  async updateProgress(id, totalTopics, completedTopics) {
    const progress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    return this.update(id, { progress, totalTopics, completedTopics });
  }

  async addSpentHours(id, hours) {
    return this.model.findByIdAndUpdate(id, { $inc: { spentHours: hours } }, { new: true });
  }
}

export default new SubjectRepository();
