import subjectService from '../services/subjectService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class SubjectController {
  create = asyncHandler(async (req, res) => {
    const subject = await subjectService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, subject, 'Subject created'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await subjectService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Subjects retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const subject = await subjectService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, subject, 'Subject retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const subject = await subjectService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, subject, 'Subject updated'));
  });

  delete = asyncHandler(async (req, res) => {
    await subjectService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Subject deleted'));
  });

  getTopics = asyncHandler(async (req, res) => {
    const topics = await subjectService.getTopics(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, topics, 'Subject topics retrieved'));
  });
}

export default new SubjectController();
