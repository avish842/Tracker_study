import exportService from '../services/exportService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class ExportController {
  exportData = asyncHandler(async (req, res) => {
    const data = await exportService.exportUserData(req.user._id);
    res.status(200).json(new ApiResponse(200, data, 'Export data generated'));
  });
}

export default new ExportController();
