import skillRepository from '../repositories/skillRepository.js';
import ApiError from '../utils/ApiError.js';

class SkillService {
  async create(userId, data) {
    return skillRepository.create({ ...data, user: userId });
  }

  async getAll(userId, query = {}) {
    return skillRepository.findByUser(userId, query);
  }

  async getById(userId, id) {
    const skill = await skillRepository.findById(id, [{ path: 'category', select: 'name color icon' }]);
    if (!skill || skill.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Skill not found');
    }
    return skill;
  }

  async update(userId, id, data) {
    const skill = await skillRepository.findById(id);
    if (!skill || skill.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Skill not found');
    }
    return skillRepository.update(id, data);
  }

  async delete(userId, id) {
    const skill = await skillRepository.findById(id);
    if (!skill || skill.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Skill not found');
    }
    return skillRepository.softDelete(id);
  }

  async addXp(id, xp) {
    return skillRepository.addXp(id, xp);
  }
}

export default new SkillService();
