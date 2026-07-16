import { getAuth } from 'firebase-admin/auth';
import userRepository from '../repositories/userRepository.js';
import { generateAccessToken, generateRefreshToken } from '../utils/tokenUtils.js';
import ApiError from '../utils/ApiError.js';
import logger from '../config/logger.js';

class AuthService {
  async googleAuth(idToken) {
    try {
      const decodedToken = await getAuth().verifyIdToken(idToken);
      const { email, name, picture, uid } = decodedToken;

      if (!email) throw new ApiError(400, 'Email not found in Google token');

      let user = await userRepository.findByEmail(email);

      if (!user) {
        user = await userRepository.create({
          name: name || email.split('@')[0],
          email,
          avatar: picture || '',
          firebaseUid: uid,
          role: 'user',
        });
        logger.info(`New user registered: ${email}`);
      }

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      await userRepository.updateRefreshToken(user._id, refreshToken);

      return {
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
          xp: user.xp,
          level: user.level,
          currentStreak: user.currentStreak,
          longestStreak: user.longestStreak,
          preferences: user.preferences,
        },
        accessToken,
        refreshToken,
      };
    } catch (error) {
      if (error instanceof ApiError) throw error;
      logger.error('Google auth error:', error);
      throw new ApiError(401, 'Invalid or expired Google token');
    }
  }

  async refreshToken(token) {
    if (!token) throw new ApiError(401, 'Refresh token required');

    const user = await userRepository.findByRefreshToken(token);
    if (!user) throw new ApiError(401, 'Invalid refresh token');

    const accessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    await userRepository.updateRefreshToken(user._id, newRefreshToken);

    return { accessToken, refreshToken: newRefreshToken };
  }

  async logout(userId) {
    await userRepository.updateRefreshToken(userId, null);
    logger.info(`User logged out: ${userId}`);
  }
}

export default new AuthService();
