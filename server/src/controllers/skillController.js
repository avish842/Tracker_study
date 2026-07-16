import skillService from '../services/skillService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class SkillController {
  create = asyncHandler(async (req, res) => {
    const skill = await skillService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, skill, 'Skill created'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await skillService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Skills retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const skill = await skillService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, skill, 'Skill retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const skill = await skillService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, skill, 'Skill updated'));
  });

  delete = asyncHandler(async (req, res) => {
    await skillService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Skill deleted'));
  });
}

export default new SkillController();
