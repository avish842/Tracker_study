import subtopicService from '../services/subtopicService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class SubtopicController {
  create = asyncHandler(async (req, res) => {
    const subtopic = await subtopicService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, subtopic, 'Subtopic created'));
  });

  getByTopic = asyncHandler(async (req, res) => {
    const { topicId } = req.query;
    const result = await subtopicService.getByTopic(req.user._id, topicId);
    res.status(200).json(new ApiResponse(200, result, 'Subtopics retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const subtopic = await subtopicService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, subtopic, 'Subtopic retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const subtopic = await subtopicService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, subtopic, 'Subtopic updated'));
  });

  toggleComplete = asyncHandler(async (req, res) => {
    const subtopic = await subtopicService.toggleComplete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, subtopic, 'Subtopic completion toggled'));
  });

  delete = asyncHandler(async (req, res) => {
    await subtopicService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Subtopic deleted'));
  });
}

export default new SubtopicController();
