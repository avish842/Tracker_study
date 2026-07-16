import attachmentService from '../services/attachmentService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class AttachmentController {
  upload = asyncHandler(async (req, res) => {
    const attachment = await attachmentService.upload(req.user._id, req.file, req.body);
    res.status(201).json(new ApiResponse(201, attachment, 'File uploaded successfully'));
  });

  getById = asyncHandler(async (req, res) => {
    const attachment = await attachmentService.getById(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, attachment, 'Attachment retrieved'));
  });

  getByRelated = asyncHandler(async (req, res) => {
    const { model, id } = req.query;
    const attachments = await attachmentService.getByRelated(model, id);
    res.status(200).json(new ApiResponse(200, attachments, 'Attachments retrieved'));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await attachmentService.getByUser(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Attachments retrieved'));
  });

  delete = asyncHandler(async (req, res) => {
    await attachmentService.delete(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, null, 'Attachment deleted'));
  });
}

export default new AttachmentController();
