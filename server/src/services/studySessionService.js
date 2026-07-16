import studySessionRepository from '../repositories/studySessionRepository.js';
import dailyActivityRepository from '../repositories/dailyActivityRepository.js';
import topicRepository from '../repositories/topicRepository.js';
import subjectRepository from '../repositories/subjectRepository.js';
import userRepository from '../repositories/userRepository.js';
import { calculateSessionXP } from '../helpers/xpCalculator.js';
import ApiError from '../utils/ApiError.js';
import logger from '../config/logger.js';

class StudySessionService {
  async startSession(userId, data) {
    const active = await studySessionRepository.findActiveSession(userId);
    if (active) throw new ApiError(400, 'You already have an active study session. End it first.');

    const session = await studySessionRepository.create({
      ...data,
      user: userId,
      startTime: new Date(),
      isActive: true,
    });

    logger.info(`Study session started: ${session._id} by user ${userId}`);
    return session;
  }

  async endSession(userId, sessionId, data = {}) {
    const session = await studySessionRepository.findById(sessionId);
    if (!session || session.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Session not found');
    }
    if (!session.isActive) throw new ApiError(400, 'Session is not active');

    const endTime = new Date();
    const duration = Math.round((endTime - new Date(session.startTime)) / 60000);
    const xpEarned = calculateSessionXP(duration);

    const updated = await studySessionRepository.update(sessionId, {
      endTime,
      duration,
      isActive: false,
      xpEarned,
      notes: data.notes || session.notes,
    });

    // Update daily activity
    await dailyActivityRepository.logActivity(userId, {
      studyMinutes: duration,
      sessionsCount: 1,
      xpEarned,
      subjectId: session.subject,
    });

    // Update topic and subject spent time
    if (session.topic) {
      await topicRepository.addSpentMinutes(session.topic, duration);
    }
    if (session.subject) {
      await subjectRepository.addSpentHours(session.subject, duration / 60);
    }

    // Add XP to user
    await userRepository.addXp(userId, xpEarned);

    logger.info(`Study session ended: ${sessionId}, duration: ${duration}min, xp: ${xpEarned}`);
    return updated;
  }

  async getActiveSession(userId) {
    return studySessionRepository.findActiveSession(userId);
  }

  async getHistory(userId, query = {}) {
    return studySessionRepository.findByUser(userId, query);
  }

  async getById(userId, id) {
    const session = await studySessionRepository.findById(id, [
      { path: 'subject', select: 'name' },
      { path: 'topic', select: 'name' },
    ]);
    if (!session || session.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Session not found');
    }
    return session;
  }

  async delete(userId, id) {
    const session = await studySessionRepository.findById(id);
    if (!session || session.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Session not found');
    }
    return studySessionRepository.softDelete(id);
  }
}

export default new StudySessionService();
