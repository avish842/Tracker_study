import BaseRepository from './BaseRepository.js';
import Resource from '../models/Resource.js';

class ResourceRepository extends BaseRepository {
  constructor() { super(Resource); }

  async findByUser(userId, { page, limit, subject, topic, type, search, tag } = {}) {
    const filter = { user: userId };
    if (subject) filter.subject = subject;
    if (topic) filter.topic = topic;
    if (type) filter.type = type;
    if (tag) filter.tags = tag;
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { tags: new RegExp(search, 'i') },
      ];
    }
    return this.findAll({
      filter, page: page || 1, limit: limit || 20,
      sort: { isFavorite: -1, createdAt: -1 },
      populate: [
        { path: 'subject', select: 'name' },
        { path: 'topic', select: 'name' },
      ],
    });
  }

  async toggleFavorite(id) {
    const resource = await this.model.findById(id);
    resource.isFavorite = !resource.isFavorite;
    await resource.save();
    return resource;
  }
}

export default new ResourceRepository();
