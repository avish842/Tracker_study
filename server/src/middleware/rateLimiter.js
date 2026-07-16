import rateLimit from 'express-rate-limit';
import {
  generalLimitConfig,
  authLimitConfig,
  uploadLimitConfig,
} from '../config/rateLimit.js';

/**
 * General rate limiter for all routes
 */
export const generalLimiter = rateLimit(generalLimitConfig);

/**
 * Auth-specific rate limiter (stricter limits)
 */
export const authLimiter = rateLimit(authLimitConfig);

/**
 * Upload-specific rate limiter
 */
export const uploadLimiter = rateLimit(uploadLimitConfig);

/**
 * Create a custom rate limiter
 * @param {number} windowMs - Window in milliseconds
 * @param {number} max - Max requests per window
 * @param {string} message - Error message
 * @returns {Function} Express rate limiter middleware
 */
export const createLimiter = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: message || 'Too many requests, please try again later.',
    },
  });
};

export default generalLimiter;
