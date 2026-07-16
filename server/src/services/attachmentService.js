import { v2 as cloudinary } from 'cloudinary';
import attachmentRepository from '../repositories/attachmentRepository.js';
import ApiError from '../utils/ApiError.js';
import logger from '../config/logger.js';

class AttachmentService {
  async upload(userId, file, { relatedModel, relatedId } = {}) {
    if (!file) throw new ApiError(400, 'No file provided');

    try {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: `study-tracker/${userId}`,
        resource_type: 'auto',
      });

      const attachment = await attachmentRepository.create({
        filename: result.public_id,
        originalName: file.originalname,
        mimetype: file.mimetype,
        size: file.size,
        url: result.secure_url,
        publicId: result.public_id,
        user: userId,
        relatedModel,
        relatedId,
      });

      logger.info(`File uploaded: ${attachment._id} by user ${userId}`);
      return attachment;
    } catch (error) {
      logger.error('Upload error:', error);
      throw new ApiError(500, 'File upload failed');
    }
  }

  async getById(userId, id) {
    const attachment = await attachmentRepository.findById(id);
    if (!attachment || attachment.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Attachment not found');
    }
    return attachment;
  }

  async getByRelated(relatedModel, relatedId) {
    return attachmentRepository.findByRelated(relatedModel, relatedId);
  }

  async getByUser(userId, query = {}) {
    return attachmentRepository.findByUser(userId, query);
  }

  async delete(userId, id) {
    const attachment = await attachmentRepository.findById(id);
    if (!attachment || attachment.user.toString() !== userId.toString()) {
      throw new ApiError(404, 'Attachment not found');
    }

    try {
      await cloudinary.uploader.destroy(attachment.publicId);
    } catch (error) {
      logger.error('Cloudinary delete error:', error);
    }

    return attachmentRepository.softDelete(id);
  }
}

export default new AttachmentService();
