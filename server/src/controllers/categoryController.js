import categoryService from '../services/categoryService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class CategoryController {
  create = asyncHandler(async (req, res) => {
    const category = await categoryService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, category, 'Category created'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await categoryService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Categories retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const category = await categoryService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, category, 'Category retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const category = await categoryService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, category, 'Category updated'));
  });

  delete = asyncHandler(async (req, res) => {
    await categoryService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Category deleted'));
  });
}

export default new CategoryController();
