import studySessionService from '../services/studySessionService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class StudySessionController {
  startSession = asyncHandler(async (req, res) => {
    const session = await studySessionService.startSession(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, session, 'Study session started'));
  });

  endSession = asyncHandler(async (req, res) => {
    const session = await studySessionService.endSession(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, session, 'Study session ended'));
  });

  getActiveSession = asyncHandler(async (req, res) => {
    const session = await studySessionService.getActiveSession(req.user._id);
    res.status(200).json(new ApiResponse(200, session, 'Active study session retrieved'));
  });

  getHistory = asyncHandler(async (req, res) => {
    const result = await studySessionService.getHistory(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Study session history retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const session = await studySessionService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, session, 'Study session retrieved'));
  });

  delete = asyncHandler(async (req, res) => {
    await studySessionService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Study session deleted'));
  });
}

export default new StudySessionController();
