import goalService from '../services/goalService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class GoalController {
  create = asyncHandler(async (req, res) => {
    const goal = await goalService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, goal, 'Goal created'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await goalService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Goals retrieved'));
  });

  getActive = asyncHandler(async (req, res) => {
    const goals = await goalService.getActive(req.user._id);
    res.status(200).json(new ApiResponse(200, goals, 'Active goals retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const goal = await goalService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, goal, 'Goal retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const goal = await goalService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, goal, 'Goal updated'));
  });

  updateProgress = asyncHandler(async (req, res) => {
    const { current } = req.body;
    const goal = await goalService.updateProgress(req.user._id, req.params.id, current);
    res.status(200).json(new ApiResponse(200, goal, 'Goal progress updated'));
  });

  delete = asyncHandler(async (req, res) => {
    await goalService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Goal deleted'));
  });
}

export default new GoalController();
