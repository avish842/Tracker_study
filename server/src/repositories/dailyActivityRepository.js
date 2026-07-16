import BaseRepository from './BaseRepository.js';
import DailyActivity from '../models/DailyActivity.js';

class DailyActivityRepository extends BaseRepository {
  constructor() { super(DailyActivity); }

  async findOrCreateToday(userId) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let activity = await this.model.findOne({ user: userId, date: today });
    if (!activity) {
      activity = await this.create({ user: userId, date: today });
    }
    return activity;
  }

  async logActivity(userId, { studyMinutes = 0, topicsCompleted = 0, subtopicsCompleted = 0, sessionsCount = 0, notesCreated = 0, xpEarned = 0, subjectId } = {}) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const update = {
      $inc: { studyMinutes, topicsCompleted, subtopicsCompleted, sessionsCount, notesCreated, xpEarned },
    };
    if (subjectId) update.$addToSet = { subjects: subjectId };
    return this.model.findOneAndUpdate(
      { user: userId, date: today },
      update,
      { upsert: true, new: true }
    );
  }

  async getRange(userId, startDate, endDate) {
    return this.model.find({
      user: userId,
      date: { $gte: new Date(startDate), $lte: new Date(endDate) },
      isDeleted: false,
    }).sort({ date: 1 }).lean();
  }

  async getHeatmapData(userId, year) {
    const start = new Date(year, 0, 1);
    const end = new Date(year, 11, 31);
    return this.model.find({
      user: userId, date: { $gte: start, $lte: end }, isDeleted: false,
    }).select('date studyMinutes').lean();
  }
}

export default new DailyActivityRepository();
