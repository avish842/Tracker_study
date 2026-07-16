import analyticsService from '../services/analyticsService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class AnalyticsController {
  getStudyHours = asyncHandler(async (req, res) => {
    const data = await analyticsService.getStudyHours(req.user._id, req.query.period);
    res.status(200).json(new ApiResponse(200, data, 'Study hours retrieved'));
  });

  getStreaks = asyncHandler(async (req, res) => {
    const data = await analyticsService.getStreaks(req.user._id);
    res.status(200).json(new ApiResponse(200, data, 'Streaks retrieved'));
  });

  getHeatmap = asyncHandler(async (req, res) => {
    const data = await analyticsService.getHeatmap(req.user._id, req.query.year);
    res.status(200).json(new ApiResponse(200, data, 'Heatmap retrieved'));
  });

  getCategoryDistribution = asyncHandler(async (req, res) => {
    const data = await analyticsService.getCategoryDistribution(req.user._id);
    res.status(200).json(new ApiResponse(200, data, 'Category distribution retrieved'));
  });

  getProductivityScore = asyncHandler(async (req, res) => {
    const data = await analyticsService.getProductivityScore(req.user._id);
    res.status(200).json(new ApiResponse(200, data, 'Productivity score retrieved'));
  });
}

export default new AnalyticsController();
