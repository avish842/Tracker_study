import userRepository from '../repositories/userRepository.js';
import categoryRepository from '../repositories/categoryRepository.js';
import subjectRepository from '../repositories/subjectRepository.js';
import topicRepository from '../repositories/topicRepository.js';
import notesRepository from '../repositories/notesRepository.js';
import dailyActivityRepository from '../repositories/dailyActivityRepository.js';

class ExportService {
  async exportUserData(userId) {
    const [
      user,
      categories,
      subjects,
      topics,
      notes,
      activity
    ] = await Promise.all([
      userRepository.findById(userId),
      categoryRepository.findByUser(userId),
      subjectRepository.findByUser(userId, { limit: 1000 }),
      topicRepository.findAll({ filter: { user: userId }, limit: 5000 }),
      notesRepository.findByUser(userId, { limit: 1000 }),
      dailyActivityRepository.findAll({ filter: { user: userId }, limit: 1000 })
    ]);

    return {
      exportDate: new Date().toISOString(),
      user: {
        name: user.name,
        email: user.email,
        xp: user.xp,
        level: user.level,
        preferences: user.preferences
      },
      data: {
        categories: categories.data,
        subjects: subjects.data,
        topics: topics.data,
        notes: notes.data,
        activity: activity.data
      }
    };
  }
}

export default new ExportService();
