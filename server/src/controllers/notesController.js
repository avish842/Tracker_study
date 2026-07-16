import notesService from '../services/notesService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class NotesController {
  create = asyncHandler(async (req, res) => {
    const note = await notesService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, note, 'Note created'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await notesService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Notes retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const note = await notesService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, note, 'Note retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const note = await notesService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, note, 'Note updated'));
  });

  delete = asyncHandler(async (req, res) => {
    await notesService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Note deleted'));
  });

  togglePin = asyncHandler(async (req, res) => {
    const note = await notesService.togglePin(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, note, 'Note pin toggled'));
  });

  toggleFavorite = asyncHandler(async (req, res) => {
    const note = await notesService.toggleFavorite(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, note, 'Note favorite toggled'));
  });

  getTags = asyncHandler(async (req, res) => {
    const tags = await notesService.getTags(req.user._id);
    res.status(200).json(new ApiResponse(200, tags, 'Tags retrieved'));
  });
}

export default new NotesController();
