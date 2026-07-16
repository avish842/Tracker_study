import notificationService from '../services/notificationService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class NotificationController {
  getAll = asyncHandler(async (req, res) => {
    const result = await notificationService.getAll(req.user._id, req.query);
    res.status(200).json(new ApiResponse(200, result, 'Notifications retrieved'));
  });

  getUnreadCount = asyncHandler(async (req, res) => {
    const count = await notificationService.getUnreadCount(req.user._id);
    res.status(200).json(new ApiResponse(200, { count }, 'Unread count retrieved'));
  });

  markRead = asyncHandler(async (req, res) => {
    const notification = await notificationService.markRead(req.user._id, req.params.id);
    res.status(200).json(new ApiResponse(200, notification, 'Notification marked read'));
  });

  markAllRead = asyncHandler(async (req, res) => {
    await notificationService.markAllRead(req.user._id);
    res.status(200).json(new ApiResponse(200, null, 'All notifications marked read'));
  });
}

export default new NotificationController();
