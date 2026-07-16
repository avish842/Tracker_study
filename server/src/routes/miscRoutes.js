import express from 'express';
import analyticsController from '../controllers/analyticsController.js';
import dashboardController from '../controllers/dashboardController.js';
import searchController from '../controllers/searchController.js';
import exportController from '../controllers/exportController.js';
import { authenticate } from '../middleware/auth.js';

// Analytics Routes
export const analyticsRoutes = express.Router();
analyticsRoutes.use(authenticate);
analyticsRoutes.get('/study-hours', analyticsController.getStudyHours);
analyticsRoutes.get('/streaks', analyticsController.getStreaks);
analyticsRoutes.get('/heatmap', analyticsController.getHeatmap);
analyticsRoutes.get('/category-distribution', analyticsController.getCategoryDistribution);
analyticsRoutes.get('/productivity', analyticsController.getProductivityScore);

// Dashboard Routes
export const dashboardRoutes = express.Router();
dashboardRoutes.use(authenticate);
dashboardRoutes.get('/', dashboardController.getDashboardData);

// Search Routes
export const searchRoutes = express.Router();
searchRoutes.use(authenticate);
searchRoutes.get('/', searchController.globalSearch);

// Export Routes
export const exportRoutes = express.Router();
exportRoutes.use(authenticate);
exportRoutes.get('/', exportController.exportData);
