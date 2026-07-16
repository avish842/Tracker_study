import topicService from '../services/topicService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class TopicController {
  create = asyncHandler(async (req, res) => {
    const topic = await topicService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, topic, 'Topic created'));
  });

  getAll = asyncHandler(async (req, res) => {
    const { subjectId } = req.query;
    const result = await topicService.getAll(req.user._id, subjectId);
    res.status(200).json(new ApiResponse(200, result, 'Topics retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const topic = await topicService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, topic, 'Topic retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const topic = await topicService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, topic, 'Topic updated'));
  });

  updateStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const topic = await topicService.updateStatus(req.user._id, req.params.id, status);
    res.status(200).json(new ApiResponse(200, topic, 'Topic status updated'));
  });

  delete = asyncHandler(async (req, res) => {
    await topicService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Topic deleted'));
  });
}

export default new TopicController();
