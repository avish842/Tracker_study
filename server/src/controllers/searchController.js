import searchService from '../services/searchService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class SearchController {
  globalSearch = asyncHandler(async (req, res) => {
    const results = await searchService.globalSearch(req.user._id, req.query.q);
    res.status(200).json(new ApiResponse(200, results, 'Search completed'));
  });
}

export default new SearchController();
