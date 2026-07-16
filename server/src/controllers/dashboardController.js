import dashboardService from '../services/dashboardService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class DashboardController {
  getDashboardData = asyncHandler(async (req, res) => {
    const data = await dashboardService.getDashboardData(req.user._id);
    res.status(200).json(new ApiResponse(200, data, 'Dashboard data retrieved'));
  });
}

export default new DashboardController();
