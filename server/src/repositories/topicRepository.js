import BaseRepository from './BaseRepository.js';
import Topic from '../models/Topic.js';

class TopicRepository extends BaseRepository {
  constructor() { super(Topic); }

  async findBySubject(subjectId, userId) {
    return this.model.find({ subject: subjectId, user: userId, isDeleted: false })
      .sort({ order: 1, createdAt: 1 }).lean();
  }

  async findRootTopics(subjectId, userId) {
    return this.model.find({ subject: subjectId, user: userId, parent: null, isDeleted: false })
      .sort({ order: 1 }).lean();
  }

  async findChildren(parentId) {
    return this.model.find({ parent: parentId, isDeleted: false }).sort({ order: 1 }).lean();
  }

  async getTopicTree(subjectId, userId) {
    const topics = await this.findBySubject(subjectId, userId);
    const map = {};
    const roots = [];
    topics.forEach((t) => { map[t._id.toString()] = { ...t, children: [] }; });
    topics.forEach((t) => {
      if (t.parent) {
        const parentKey = t.parent.toString();
        if (map[parentKey]) map[parentKey].children.push(map[t._id.toString()]);
      } else {
        roots.push(map[t._id.toString()]);
      }
    });
    return roots;
  }

  async updateStatus(id, status) {
    const completionPercentage = status === 'completed' ? 100 : status === 'in-progress' ? 50 : 0;
    return this.update(id, { status, completionPercentage });
  }

  async countBySubject(subjectId) {
    return this.count({ subject: subjectId });
  }

  async countCompletedBySubject(subjectId) {
    return this.count({ subject: subjectId, status: 'completed' });
  }

  async addSpentMinutes(id, minutes) {
    return this.model.findByIdAndUpdate(id, { $inc: { spentMinutes: minutes } }, { new: true });
  }
}

export default new TopicRepository();
