import BaseRepository from './BaseRepository.js';
import Category from '../models/Category.js';

class CategoryRepository extends BaseRepository {
  constructor() { super(Category); }

  async findByUserAndName(userId, name) {
    return this.model.findOne({ user: userId, name, isDeleted: false });
  }

  async findByUser(userId, opts = {}) {
    return this.findAll({ filter: { user: userId, ...opts }, sort: { sortOrder: 1, createdAt: -1 } });
  }
}

export default new CategoryRepository();
