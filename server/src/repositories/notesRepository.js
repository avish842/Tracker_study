import BaseRepository from './BaseRepository.js';
import Notes from '../models/Notes.js';

class NotesRepository extends BaseRepository {
  constructor() { super(Notes); }

  async findByUser(userId, { page, limit, subject, topic, search, isPinned, tag } = {}) {
    const filter = { user: userId };
    if (subject) filter.subject = subject;
    if (topic) filter.topic = topic;
    if (isPinned !== undefined) filter.isPinned = isPinned;
    if (tag) filter.tags = tag;
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { content: new RegExp(search, 'i') },
        { tags: new RegExp(search, 'i') },
      ];
    }
    return this.findAll({
      filter, page: page || 1, limit: limit || 20,
      sort: { isPinned: -1, updatedAt: -1 },
      populate: [
        { path: 'subject', select: 'name' },
        { path: 'topic', select: 'name' },
      ],
    });
  }

  async togglePin(id) {
    const note = await this.model.findById(id);
    note.isPinned = !note.isPinned;
    await note.save();
    return note;
  }

  async toggleFavorite(id) {
    const note = await this.model.findById(id);
    note.isFavorite = !note.isFavorite;
    await note.save();
    return note;
  }

  async getAllTags(userId) {
    const result = await this.model.aggregate([
      { $match: { user: userId, isDeleted: false } },
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    return result;
  }
}

export default new NotesRepository();
