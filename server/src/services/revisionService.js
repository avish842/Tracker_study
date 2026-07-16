import revisionRepository from '../repositories/revisionRepository.js';
import { calculateNextReview } from '../helpers/spacedRepetition.js';
import userRepository from '../repositories/userRepository.js';
import { calculateSessionXP } from '../helpers/xpCalculator.js';
import ApiError from '../utils/ApiError.js';

class RevisionService {
  async scheduleRevision(userId, topicId) {
    const existing = await revisionRepository.findByTopic(userId, topicId);
    if (existing) return existing;

    return revisionRepository.create({
      user: userId,
      topic: topicId,
      nextReviewDate: new Date(),
      interval: 1,
      easeFactor: 2.5,
      repetitions: 0,
      status: 'due',
    });
  }

  async getDueRevisions(userId, limit) {
    return revisionRepository.findDueRevisions(userId, limit);
  }

  async reviewTopic(userId, revisionId, quality) {
    const revision = await revisionRepository.findById(revisionId);
    if (!revision || revision.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Revision not found');
    }

    const { interval, easeFactor, repetitions } = calculateNextReview(
      quality,
      revision.repetitions,
      revision.easeFactor,
      revision.interval
    );

    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + interval);

    const updated = await revisionRepository.update(revisionId, {
      interval,
      easeFactor,
      repetitions,
      quality,
      nextReviewDate,
      lastReviewDate: new Date(),
      status: 'due',
    });

    // Award XP for revision
    const xp = calculateSessionXP(5);
    await userRepository.addXp(userId, xp);

    return updated;
  }

  async getAll(userId, query = {}) {
    return revisionRepository.findByUser(userId, query);
  }

  async getByTopic(userId, topicId) {
    return revisionRepository.findByTopic(userId, topicId);
  }
}

export default new RevisionService();
