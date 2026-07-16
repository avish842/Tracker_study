import express from 'express';
import achievementController from '../controllers/achievementController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', achievementController.getAll);

export default router;
