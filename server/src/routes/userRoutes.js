import express from 'express';
import userController from '../controllers/userController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /api/v1/users/profile:
 *   get:
 *     summary: Get user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 */
router.get('/profile', userController.getProfile);

/**
 * @swagger
 * /api/v1/users/profile:
 *   put:
 *     summary: Update user profile
 *     tags: [Users]
 */
router.put('/profile', userController.updateProfile);

/**
 * @swagger
 * /api/v1/users/preferences:
 *   put:
 *     summary: Update user preferences
 *     tags: [Users]
 */
router.put('/preferences', userController.updatePreferences);

/**
 * @swagger
 * /api/v1/users/stats:
 *   get:
 *     summary: Get user stats (xp, level, streaks)
 *     tags: [Users]
 */
router.get('/stats', userController.getStats);

export default router;
