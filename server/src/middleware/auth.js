import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import User from '../models/User.js';

/**
 * Authentication middleware
 * Verifies JWT access token from Authorization header
 */
const auth = asyncHandler(async (req, res, next) => {
  let token;

  // Check Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw ApiError.unauthorized('Access denied. No token provided.');
  }

  try {
    const decoded = jwt.verify(token, env.ACCESS_TOKEN_SECRET);

    const user = await User.findById(decoded.userId).select('-refreshToken');

    if (!user) {
      throw ApiError.unauthorized('User not found. Token is invalid.');
    }

    if (user.isDeleted) {
      throw ApiError.unauthorized('Account has been deactivated.');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof ApiError) throw error;

    if (error.name === 'TokenExpiredError') {
      throw ApiError.unauthorized('Token has expired. Please login again.');
    }

    if (error.name === 'JsonWebTokenError') {
      throw ApiError.unauthorized('Invalid token.');
    }

    throw ApiError.unauthorized('Authentication failed.');
  }
});

/**
 * Optional authentication - doesn't fail if no token present
 */
export const optionalAuth = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, env.ACCESS_TOKEN_SECRET);
      const user = await User.findById(decoded.userId).select('-refreshToken');
      if (user && !user.isDeleted) {
        req.user = user;
      }
    } catch {
      // Silent fail for optional auth
    }
  }

  next();
});

export const authenticate = auth;
export default auth;
