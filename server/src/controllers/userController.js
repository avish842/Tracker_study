import userService from '../services/userService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class UserController {
  getProfile = asyncHandler(async (req, res) => {
    const user = await userService.getProfile(req.user._id);
    res.status(200).json(new ApiResponse(200, user, 'Profile retrieved'));
  });

  updateProfile = asyncHandler(async (req, res) => {
    const user = await userService.updateProfile(req.user._id, req.body);
    res.status(200).json(new ApiResponse(200, user, 'Profile updated'));
  });

  updatePreferences = asyncHandler(async (req, res) => {
    const user = await userService.updatePreferences(req.user._id, req.body);
    res.status(200).json(new ApiResponse(200, user, 'Preferences updated'));
  });

  getStats = asyncHandler(async (req, res) => {
    const stats = await userService.getUserStats(req.user._id);
    res.status(200).json(new ApiResponse(200, stats, 'User stats retrieved'));
  });
}

export default new UserController();
