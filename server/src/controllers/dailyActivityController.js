import dailyActivityService from '../services/dailyActivityService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class DailyActivityController {
  getDaily = asyncHandler(async (req, res) => {
    const activity = await dailyActivityService.getDailyStats(req.user._id, req.query.date);
    res.status(200).json(new ApiResponse(200, activity, 'Daily activity retrieved'));
  });

  getWeeklySummary = asyncHandler(async (req, res) => {
    const summary = await dailyActivityService.getWeeklySummary(req.user._id, req.query.date);
    res.status(200).json(new ApiResponse(200, summary, 'Weekly summary retrieved'));
  });

  getMonthlySummary = asyncHandler(async (req, res) => {
    const summary = await dailyActivityService.getMonthlySummary(req.user._id, req.query.date);
    res.status(200).json(new ApiResponse(200, summary, 'Monthly summary retrieved'));
  });
}

export default new DailyActivityController();
