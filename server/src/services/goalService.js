import goalRepository from '../repositories/goalRepository.js';
import ApiError from '../utils/ApiError.js';

class GoalService {
  async create(userId, data) {
    return goalRepository.create({ ...data, user: userId });
  }

  async getAll(userId, query = {}) {
    return goalRepository.findByUser(userId, query);
  }

  async getActive(userId) {
    return goalRepository.getActiveGoals(userId);
  }

  async getById(userId, id) {
    const goal = await goalRepository.findById(id, [{ path: 'category', select: 'name color' }]);
    if (!goal || goal.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Goal not found');
    }
    return goal;
  }

  async update(userId, id, data) {
    const goal = await goalRepository.findById(id);
    if (!goal || goal.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Goal not found');
    }
    return goalRepository.update(id, data);
  }

  async updateProgress(userId, id, current) {
    const goal = await goalRepository.findById(id);
    if (!goal || goal.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Goal not found');
    }
    return goalRepository.updateProgress(id, current);
  }

  async delete(userId, id) {
    const goal = await goalRepository.findById(id);
    if (!goal || goal.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Goal not found');
    }
    return goalRepository.softDelete(id);
  }
}

export default new GoalService();
