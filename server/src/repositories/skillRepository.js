import BaseRepository from './BaseRepository.js';
import Skill from '../models/Skill.js';

class SkillRepository extends BaseRepository {
  constructor() { super(Skill); }

  async findByUser(userId, { page, limit, category, proficiency, search } = {}) {
    const filter = { user: userId };
    if (category) filter.category = category;
    if (proficiency) filter.proficiency = proficiency;
    if (search) filter.name = new RegExp(search, 'i');
    return this.findAll({
      filter, page: page || 1, limit: limit || 20,
      populate: [{ path: 'category', select: 'name color icon' }],
    });
  }

  async addXp(id, xp) {
    const skill = await this.model.findById(id);
    skill.xp += xp;
    skill.level = Math.floor(skill.xp / 100) + 1;
    if (skill.level >= 20) skill.proficiency = 'expert';
    else if (skill.level >= 10) skill.proficiency = 'advanced';
    else if (skill.level >= 5) skill.proficiency = 'intermediate';
    await skill.save();
    return skill;
  }
}

export default new SkillRepository();
