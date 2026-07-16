import revisionService from '../services/revisionService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class RevisionController {
  getDue = asyncHandler(async (req, res) => {
    const limit = parseInt(req.query.limit, 10) || 20;
    const revisions = await revisionService.getDueRevisions(req.user._id, limit);
    res.status(200).json(new ApiResponse(200, revisions, 'Due revisions retrieved'));
  });

  review = asyncHandler(async (req, res) => {
    const { quality } = req.body;
    const revision = await revisionService.reviewTopic(req.user._id, req.params.id, quality);
    res.status(200).json(new ApiResponse(200, revision, 'Topic reviewed'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await revisionService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Revisions retrieved'));
  });
}

export default new RevisionController();
