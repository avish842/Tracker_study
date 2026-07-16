import userRepository from '../repositories/userRepository.js';
import ApiError from '../utils/ApiError.js';

class UserService {
  async getProfile(userId) {
    const user = await userRepository.findById(userId);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  async updateProfile(userId, data) {
    const user = await userRepository.update(userId, data);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  async updatePreferences(userId, preferences) {
    const user = await userRepository.findById(userId);
    if (!user) throw new ApiError(404, 'User not found');
    return userRepository.update(userId, {
      preferences: { ...user.preferences, ...preferences },
    });
  }

  async getUserStats(userId) {
    const user = await userRepository.findById(userId);
    if (!user) throw new ApiError(404, 'User not found');
    return {
      xp: user.xp,
      level: user.level,
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
    };
  }
}

export default new UserService();
