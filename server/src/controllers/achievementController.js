import achievementService from '../services/achievementService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class AchievementController {
  getAll = asyncHandler(async (req, res) => {
    const achievements = await achievementService.getUserAchievements(req.user._id);
    res.status(200).json(new ApiResponse(200, achievements, 'Achievements retrieved'));
  });
}

export default new AchievementController();
