import resourceRepository from '../repositories/resourceRepository.js';
import ApiError from '../utils/ApiError.js';

class ResourceService {
  async create(userId, data) {
    return resourceRepository.create({ ...data, user: userId });
  }

  async getAll(userId, query = {}) {
    return resourceRepository.findByUser(userId, query);
  }

  async getById(userId, id) {
    const resource = await resourceRepository.findById(id, [
      { path: 'subject', select: 'name' },
      { path: 'topic', select: 'name' },
    ]);
    if (!resource || resource.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Resource not found');
    }
    return resource;
  }

  async update(userId, id, data) {
    const resource = await resourceRepository.findById(id);
    if (!resource || resource.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Resource not found');
    }
    return resourceRepository.update(id, data);
  }

  async delete(userId, id) {
    const resource = await resourceRepository.findById(id);
    if (!resource || resource.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Resource not found');
    }
    return resourceRepository.softDelete(id);
  }

  async toggleFavorite(userId, id) {
    const resource = await resourceRepository.findById(id);
    if (!resource || resource.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Resource not found');
    }
    return resourceRepository.toggleFavorite(id);
  }
}

export default new ResourceService();
