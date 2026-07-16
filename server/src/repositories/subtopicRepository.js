import BaseRepository from './BaseRepository.js';
import Subtopic from '../models/Subtopic.js';

class SubtopicRepository extends BaseRepository {
  constructor() { super(Subtopic); }

  async findByTopic(topicId, userId) {
    return this.model.find({ topic: topicId, user: userId, isDeleted: false })
      .sort({ order: 1 }).lean();
  }

  async countByTopic(topicId) {
    return this.count({ topic: topicId });
  }

  async countCompletedByTopic(topicId) {
    return this.count({ topic: topicId, isCompleted: true });
  }

  async toggleComplete(id) {
    const doc = await this.model.findById(id);
    doc.isCompleted = !doc.isCompleted;
    doc.status = doc.isCompleted ? 'completed' : 'not-started';
    await doc.save();
    return doc;
  }
}

export default new SubtopicRepository();
