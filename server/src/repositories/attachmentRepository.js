import BaseRepository from './BaseRepository.js';
import Attachment from '../models/Attachment.js';

class AttachmentRepository extends BaseRepository {
  constructor() { super(Attachment); }

  async findByRelated(relatedModel, relatedId) {
    return this.model.find({ relatedModel, relatedId, isDeleted: false }).lean();
  }

  async findByUser(userId, { page, limit } = {}) {
    return this.findAll({ filter: { user: userId }, page: page || 1, limit: limit || 20 });
  }
}

export default new AttachmentRepository();
