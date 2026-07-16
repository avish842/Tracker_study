import cloudinary from '../config/cloudinary.js';
import logger from '../config/logger.js';
import ApiError from './ApiError.js';

/**
 * Upload a file buffer to Cloudinary
 * @param {Buffer} fileBuffer - File buffer from multer
 * @param {object} options - Upload options
 * @param {string} options.folder - Cloudinary folder path
 * @param {string} options.resourceType - Resource type (image, video, raw, auto)
 * @param {string} options.publicId - Custom public ID
 * @returns {Promise<object>} Cloudinary upload result
 */
export const uploadToCloudinary = (fileBuffer, options = {}) => {
  return new Promise((resolve, reject) => {
    const {
      folder = 'study-tracker',
      resourceType = 'auto',
      publicId,
      transformation,
    } = options;

    const uploadOptions = {
      folder,
      resource_type: resourceType,
      ...(publicId && { public_id: publicId }),
      ...(transformation && { transformation }),
    };

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error) {
          logger.error('Cloudinary upload error:', error);
          reject(ApiError.internal('File upload failed'));
        } else {
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            format: result.format,
            size: result.bytes,
            width: result.width,
            height: result.height,
            resourceType: result.resource_type,
          });
        }
      }
    );

    uploadStream.end(fileBuffer);
  });
};

/**
 * Delete a file from Cloudinary
 * @param {string} publicId - Cloudinary public ID of the file
 * @param {string} resourceType - Resource type (image, video, raw)
 * @returns {Promise<object>} Deletion result
 */
export const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
    logger.info(`Cloudinary file deleted: ${publicId}`);
    return result;
  } catch (error) {
    logger.error('Cloudinary delete error:', error);
    throw ApiError.internal('File deletion failed');
  }
};

/**
 * Upload an avatar image with automatic transformations
 * @param {Buffer} fileBuffer - Image file buffer
 * @param {string} userId - User ID for organizing uploads
 * @returns {Promise<object>} Cloudinary upload result
 */
export const uploadAvatar = (fileBuffer, userId) => {
  return uploadToCloudinary(fileBuffer, {
    folder: `study-tracker/avatars/${userId}`,
    resourceType: 'image',
    transformation: [
      { width: 300, height: 300, crop: 'fill', gravity: 'face' },
      { quality: 'auto', fetch_format: 'auto' },
    ],
  });
};

/**
 * Upload an attachment file
 * @param {Buffer} fileBuffer - File buffer
 * @param {string} userId - User ID
 * @param {string} originalName - Original filename
 * @returns {Promise<object>} Cloudinary upload result
 */
export const uploadAttachment = (fileBuffer, userId, originalName) => {
  return uploadToCloudinary(fileBuffer, {
    folder: `study-tracker/attachments/${userId}`,
    resourceType: 'auto',
    publicId: `${Date.now()}-${originalName.replace(/\.[^/.]+$/, '')}`,
  });
};
