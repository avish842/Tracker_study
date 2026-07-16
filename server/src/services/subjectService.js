import subjectRepository from '../repositories/subjectRepository.js';
import topicRepository from '../repositories/topicRepository.js';
import ApiError from '../utils/ApiError.js';

class SubjectService {
  async create(userId, data) {
    return subjectRepository.create({ ...data, user: userId });
  }

  async getAll(userId, query = {}) {
    return subjectRepository.findByUser(userId, query);
  }

  async getById(userId, id) {
    const subject = await subjectRepository.findById(id, [{ path: 'category', select: 'name color icon' }]);
    if (!subject || subject.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Subject not found');
    }
    return subject;
  }

  async update(userId, id, data) {
    const subject = await subjectRepository.findById(id);
    if (!subject || subject.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Subject not found');
    }
    return subjectRepository.update(id, data);
  }

  async delete(userId, id) {
    const subject = await subjectRepository.findById(id);
    if (!subject || subject.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Subject not found');
    }
    return subjectRepository.softDelete(id);
  }

  async recalculateProgress(subjectId) {
    const total = await topicRepository.countBySubject(subjectId);
    const completed = await topicRepository.countCompletedBySubject(subjectId);
    return subjectRepository.updateProgress(subjectId, total, completed);
  }

  async getTopics(userId, subjectId) {
    const subject = await subjectRepository.findById(subjectId);
    if (!subject || subject.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Subject not found');
    }
    return topicRepository.getTopicTree(subjectId, userId);
  }
}

export default new SubjectService();
