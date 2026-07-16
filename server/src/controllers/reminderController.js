import reminderService from '../services/reminderService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class ReminderController {
  create = asyncHandler(async (req, res) => {
    const reminder = await reminderService.create(req.user._id, req.body);
    res.status(201).json(new ApiResponse(201, reminder, 'Reminder created'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await reminderService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Reminders retrieved'));
  });

  getById = asyncHandler(async (req, res) => {
    const reminder = await reminderService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, reminder, 'Reminder retrieved'));
  });

  update = asyncHandler(async (req, res) => {
    const reminder = await reminderService.update(req.user._id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, reminder, 'Reminder updated'));
  });

  delete = asyncHandler(async (req, res) => {
    await reminderService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Reminder deleted'));
  });
}

export default new ReminderController();
