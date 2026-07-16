import categoryRepository from '../repositories/categoryRepository.js';
import ApiError from '../utils/ApiError.js';

class CategoryService {
  async create(userId, data) {
    const exists = await categoryRepository.findByUserAndName(userId, data.name);
    if (exists) throw new ApiError(409, 'Category with this name already exists');
    return categoryRepository.create({ ...data, user: userId });
  }

  async getAll(userId, query = {}) {
    return categoryRepository.findByUser(userId, query);
  }

  async getById(userId, id) {
    const category = await categoryRepository.findById(id);
    if (!category || category.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Category not found');
    }
    return category;
  }

  async update(userId, id, data) {
    const category = await categoryRepository.findById(id);
    if (!category || category.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Category not found');
    }
    return categoryRepository.update(id, data);
  }

  async delete(userId, id) {
    const category = await categoryRepository.findById(id);
    if (!category || category.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Category not found');
    }
    return categoryRepository.softDelete(id);
  }
}

export default new CategoryService();
