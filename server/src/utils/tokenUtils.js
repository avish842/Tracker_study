import jwt from 'jsonwebtoken';
import env from '../config/env.js';

/**
 * Generate JWT access token
 * @param {object} payload - Token payload (userId, email, role)
 * @returns {string} JWT access token
 */
export const generateAccessToken = (payload) => {
  return jwt.sign(payload, env.ACCESS_TOKEN_SECRET, {
    expiresIn: env.ACCESS_TOKEN_EXPIRY,
  });
};

/**
 * Generate JWT refresh token
 * @param {object} payload - Token payload (userId)
 * @returns {string} JWT refresh token
 */
export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, env.REFRESH_TOKEN_SECRET, {
    expiresIn: env.REFRESH_TOKEN_EXPIRY,
  });
};

/**
 * Verify JWT access token
 * @param {string} token - JWT access token
 * @returns {object} Decoded token payload
 */
export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.ACCESS_TOKEN_SECRET);
};

/**
 * Verify JWT refresh token
 * @param {string} token - JWT refresh token
 * @returns {object} Decoded token payload
 */
export const verifyRefreshToken = (token) => {
  return jwt.verify(token, env.REFRESH_TOKEN_SECRET);
};

/**
 * Generate both access and refresh tokens
 * @param {object} user - User object
 * @returns {object} { accessToken, refreshToken }
 */
export const generateTokenPair = (user) => {
  const accessToken = generateAccessToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    userId: user._id.toString(),
  });

  return { accessToken, refreshToken };
};

/**
 * Get refresh token cookie options
 * @returns {object} Cookie options
 */
export const getRefreshTokenCookieOptions = () => {
  return {
    httpOnly: true,
    secure: env.IS_PRODUCTION,
    sameSite: env.IS_PRODUCTION ? 'strict' : 'lax',
    maxAge: 10 * 24 * 60 * 60 * 1000, // 10 days
    path: '/',
  };
};
