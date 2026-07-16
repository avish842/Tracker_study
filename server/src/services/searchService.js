import subjectRepository from '../repositories/subjectRepository.js';
import topicRepository from '../repositories/topicRepository.js';
import notesRepository from '../repositories/notesRepository.js';
import resourceRepository from '../repositories/resourceRepository.js';
import skillRepository from '../repositories/skillRepository.js';

class SearchService {
  async globalSearch(userId, query) {
    if (!query || query.trim().length < 2) {
      return { subjects: [], topics: [], notes: [], resources: [], skills: [] };
    }

    const [subjects, topics, notes, resources, skills] = await Promise.all([
      subjectRepository.search(query, ['name', 'description'], { limit: 5 }),
      topicRepository.search(query, ['name', 'description'], { limit: 5 }),
      notesRepository.search(query, ['title', 'content', 'tags'], { limit: 5 }),
      resourceRepository.search(query, ['title', 'description', 'tags'], { limit: 5 }),
      skillRepository.search(query, ['name'], { limit: 5 })
    ]);

    return {
      subjects: subjects.data,
      topics: topics.data,
      notes: notes.data,
      resources: resources.data,
      skills: skills.data
    };
  }
}

export default new SearchService();
