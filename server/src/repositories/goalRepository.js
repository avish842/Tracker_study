import BaseRepository from './BaseRepository.js';
import Goal from '../models/Goal.js';

class GoalRepository extends BaseRepository {
  constructor() { super(Goal); }

  async findByUser(userId, { page, limit, status, type } = {}) {
    const filter = { user: userId };
    if (status) filter.status = status;
    if (type) filter.type = type;
    return this.findAll({
      filter, page: page || 1, limit: limit || 20,
      sort: { status: 1, endDate: 1 },
      populate: [{ path: 'category', select: 'name color' }],
    });
  }

  async getActiveGoals(userId) {
    return this.model.find({ user: userId, status: 'active', isDeleted: false })
      .populate('category', 'name color').lean();
  }

  async updateProgress(id, current) {
    const goal = await this.model.findById(id);
    goal.current = current;
    if (goal.current >= goal.target) goal.status = 'completed';
    await goal.save();
    return goal;
  }

  async failExpiredGoals() {
    return this.model.updateMany(
      { status: 'active', endDate: { $lt: new Date() }, isDeleted: false },
      { $set: { status: 'failed' } }
    );
  }
}

export default new GoalRepository();
