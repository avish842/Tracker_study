import notesRepository from '../repositories/notesRepository.js';
import dailyActivityRepository from '../repositories/dailyActivityRepository.js';
import ApiError from '../utils/ApiError.js';

class NotesService {
  async create(userId, data) {
    const note = await notesRepository.create({ ...data, user: userId });
    await dailyActivityRepository.logActivity(userId, { notesCreated: 1 });
    return note;
  }

  async getAll(userId, query = {}) {
    return notesRepository.findByUser(userId, query);
  }

  async getById(userId, id) {
    const note = await notesRepository.findById(id, [
      { path: 'subject', select: 'name' },
      { path: 'topic', select: 'name' },
    ]);
    if (!note || note.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Note not found');
    }
    return note;
  }

  async update(userId, id, data) {
    const note = await notesRepository.findById(id);
    if (!note || note.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Note not found');
    }
    return notesRepository.update(id, data);
  }

  async delete(userId, id) {
    const note = await notesRepository.findById(id);
    if (!note || note.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Note not found');
    }
    return notesRepository.softDelete(id);
  }

  async togglePin(userId, id) {
    const note = await notesRepository.findById(id);
    if (!note || note.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Note not found');
    }
    return notesRepository.togglePin(id);
  }

  async toggleFavorite(userId, id) {
    const note = await notesRepository.findById(id);
    if (!note || note.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Note not found');
    }
    return notesRepository.toggleFavorite(id);
  }

  async getTags(userId) {
    return notesRepository.getAllTags(userId);
  }
}

export default new NotesService();
