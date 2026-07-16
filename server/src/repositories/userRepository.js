import BaseRepository from './BaseRepository.js';
import User from '../models/User.js';

class UserRepository extends BaseRepository {
  constructor() { super(User); }

  async findByEmail(email) {
    return this.model.findOne({ email, isDeleted: false });
  }

  async findByRefreshToken(token) {
    return this.model.findOne({ refreshToken: token, isDeleted: false });
  }

  async updateRefreshToken(userId, token) {
    const updateData = { refreshToken: token };
    if (token) {
      updateData.lastActiveDate = new Date();
    }
    return this.model.findByIdAndUpdate(userId, updateData, { new: true });
  }

  async addXp(userId, xp) {
    const user = await this.model.findById(userId);
    if (!user) return null;
    user.addXP(xp);
    await user.save();
    return user;
  }

  async updateStreak(userId, current, longest) {
    return this.model.findByIdAndUpdate(userId, {
      currentStreak: current,
      longestStreak: longest,
    }, { new: true });
  }
}

export default new UserRepository();
