import topicRepository from '../repositories/topicRepository.js';
import subjectService from './subjectService.js';
import ApiError from '../utils/ApiError.js';

class TopicService {
  async create(userId, data) {
    const topic = await topicRepository.create({ ...data, user: userId });
    await subjectService.recalculateProgress(data.subject);
    return topic;
  }

  async getAll(userId, subjectId) {
    return topicRepository.getTopicTree(subjectId, userId);
  }

  async getById(userId, id) {
    const topic = await topicRepository.findById(id, [
      { path: 'subject', select: 'name' },
      { path: 'parent', select: 'name' },
    ]);
    if (!topic || topic.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Topic not found');
    }
    return topic;
  }

  async update(userId, id, data) {
    const topic = await topicRepository.findById(id);
    if (!topic || topic.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Topic not found');
    }
    const updated = await topicRepository.update(id, data);
    if (data.status) await subjectService.recalculateProgress(topic.subject);
    return updated;
  }

  async updateStatus(userId, id, status) {
    const topic = await topicRepository.findById(id);
    if (!topic || topic.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Topic not found');
    }
    const updated = await topicRepository.updateStatus(id, status);
    await subjectService.recalculateProgress(topic.subject);
    return updated;
  }

  async delete(userId, id) {
    const topic = await topicRepository.findById(id);
    if (!topic || topic.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Topic not found');
    }
    await topicRepository.softDelete(id);
    await subjectService.recalculateProgress(topic.subject);
  }

  async getChildren(id) {
    return topicRepository.findChildren(id);
  }
}

export default new TopicService();
