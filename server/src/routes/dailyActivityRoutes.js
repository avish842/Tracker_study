import express from 'express';
import dailyActivityController from '../controllers/dailyActivityController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', dailyActivityController.getDaily);
router.get('/summary/weekly', dailyActivityController.getWeeklySummary);
router.get('/summary/monthly', dailyActivityController.getMonthlySummary);

export default router;
