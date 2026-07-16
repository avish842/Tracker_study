import subtopicRepository from '../repositories/subtopicRepository.js';
import ApiError from '../utils/ApiError.js';

class SubtopicService {
  async create(userId, data) {
    return subtopicRepository.create({ ...data, user: userId });
  }

  async getByTopic(userId, topicId) {
    return subtopicRepository.findByTopic(topicId, userId);
  }

  async getById(userId, id) {
    const subtopic = await subtopicRepository.findById(id);
    if (!subtopic || subtopic.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Subtopic not found');
    }
    return subtopic;
  }

  async update(userId, id, data) {
    const subtopic = await subtopicRepository.findById(id);
    if (!subtopic || subtopic.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Subtopic not found');
    }
    return subtopicRepository.update(id, data);
  }

  async toggleComplete(userId, id) {
    const subtopic = await subtopicRepository.findById(id);
    if (!subtopic || subtopic.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Subtopic not found');
    }
    return subtopicRepository.toggleComplete(id);
  }

  async delete(userId, id) {
    const subtopic = await subtopicRepository.findById(id);
    if (!subtopic || subtopic.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Subtopic not found');
    }
    return subtopicRepository.softDelete(id);
  }
}

export default new SubtopicService();
