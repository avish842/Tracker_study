import BaseRepository from './BaseRepository.js';
import Revision from '../models/Revision.js';

class RevisionRepository extends BaseRepository {
  constructor() { super(Revision); }

  async findDueRevisions(userId, limit = 20) {
    return this.model.find({
      user: userId, nextReviewDate: { $lte: new Date() },
      status: { $in: ['due', 'overdue'] }, isDeleted: false,
    }).populate('topic', 'name subject').sort({ nextReviewDate: 1 }).limit(limit).lean();
  }

  async findByTopic(userId, topicId) {
    return this.model.findOne({ user: userId, topic: topicId, isDeleted: false });
  }

  async findByUser(userId, { page, limit, status } = {}) {
    const filter = { user: userId };
    if (status) filter.status = status;
    return this.findAll({
      filter, page: page || 1, limit: limit || 20,
      sort: { nextReviewDate: 1 },
      populate: [{ path: 'topic', select: 'name subject' }],
    });
  }

  async markOverdue() {
    return this.model.updateMany(
      { nextReviewDate: { $lt: new Date() }, status: 'due', isDeleted: false },
      { $set: { status: 'overdue' } }
    );
  }
}

export default new RevisionRepository();
