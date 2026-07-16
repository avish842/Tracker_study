import multer from 'multer';
import ApiError from '../utils/ApiError.js';

/**
 * Multer configuration for file uploads using memory storage
 * Files are stored in memory as Buffer objects then uploaded to Cloudinary
 */

const storage = multer.memoryStorage();

/**
 * File filter to validate upload types
 */
const fileFilter = (req, file, cb) => {
  const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  const allowedDocTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'text/plain',
    'text/csv',
    'text/markdown',
  ];

  const allAllowed = [...allowedImageTypes, ...allowedDocTypes];

  if (allAllowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(ApiError.badRequest(`File type '${file.mimetype}' is not allowed`), false);
  }
};

/**
 * Image-only file filter
 */
const imageFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(ApiError.badRequest('Only image files are allowed'), false);
  }
};

/**
 * Upload middleware for general file uploads (max 10MB)
 */
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB
    files: 5,
  },
});

/**
 * Upload middleware for avatar images (max 2MB)
 */
export const uploadAvatar = multer({
  storage,
  fileFilter: imageFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2 MB
    files: 1,
  },
});

/**
 * Single file upload middleware
 * @param {string} fieldName - Form field name
 * @returns {Function} Multer middleware
 */
export const singleUpload = (fieldName = 'file') => upload.single(fieldName);

/**
 * Multiple file upload middleware
 * @param {string} fieldName - Form field name
 * @param {number} maxCount - Maximum number of files
 * @returns {Function} Multer middleware
 */
export const multiUpload = (fieldName = 'files', maxCount = 5) =>
  upload.array(fieldName, maxCount);

/**
 * Avatar upload middleware
 */
export const avatarUpload = uploadAvatar.single('avatar');

export default upload;
