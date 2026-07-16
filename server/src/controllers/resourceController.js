import resourceService from '../services/resourceService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class ResourceController {
  create = asyncHandler(async (req, res) => {
    const resource = await resourceService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, resource, 'Resource created'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await resourceService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Resources retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const resource = await resourceService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, resource, 'Resource retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const resource = await resourceService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, resource, 'Resource updated'));
  });

  delete = asyncHandler(async (req, res) => {
    await resourceService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Resource deleted'));
  });

  toggleFavorite = asyncHandler(async (req, res) => {
    const resource = await resourceService.toggleFavorite(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, resource, 'Resource favorite toggled'));
  });
}

export default new ResourceController();
