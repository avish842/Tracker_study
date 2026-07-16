import BaseRepository from './BaseRepository.js';
import StudySession from '../models/StudySession.js';

class StudySessionRepository extends BaseRepository {
  constructor() { super(StudySession); }

  async findActiveSession(userId) {
    return this.model.findOne({ user: userId, isActive: true, isDeleted: false })
      .populate('subject', 'name').populate('topic', 'name');
  }

  async findByUser(userId, { page, limit, subject, startDate, endDate } = {}) {
    const filter = { user: userId };
    if (subject) filter.subject = subject;
    if (startDate || endDate) {
      filter.startTime = {};
      if (startDate) filter.startTime.$gte = new Date(startDate);
      if (endDate) filter.startTime.$lte = new Date(endDate);
    }
    return this.findAll({
      filter, page: page || 1, limit: limit || 20,
      sort: { startTime: -1 },
      populate: [
        { path: 'subject', select: 'name' },
        { path: 'topic', select: 'name' },
      ],
    });
  }

  async getTotalMinutesByUser(userId, startDate, endDate) {
    const match = { user: userId, isDeleted: false };
    if (startDate) match.startTime = { $gte: new Date(startDate) };
    if (endDate) {
      match.startTime = match.startTime || {};
      match.startTime.$lte = new Date(endDate);
    }
    const result = await this.model.aggregate([
      { $match: match },
      { $group: { _id: null, total: { $sum: '$duration' } } },
    ]);
    return result[0]?.total || 0;
  }

  async getSessionsByDate(userId, date) {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);
    return this.model.find({
      user: userId, startTime: { $gte: start, $lte: end }, isDeleted: false,
    }).populate('subject', 'name').populate('topic', 'name').lean();
  }
}

export default new StudySessionRepository();
