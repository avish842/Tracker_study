import authService from '../services/authService.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

class AuthController {
  googleAuth = asyncHandler(async (req, res) => {
    const { idToken } = req.body;
    const result = await authService.googleAuth(idToken);
    
    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 10 * 24 * 60 * 60 * 1000 // 10 days
    });

    res.status(200).json(new ApiResponse(200, {
      user: result.user,
      accessToken: result.accessToken
    }, 'Authentication successful'));
  });

  refreshToken = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
    const result = await authService.refreshToken(refreshToken);
    
    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 10 * 24 * 60 * 60 * 1000
    });

    res.status(200).json(new ApiResponse(200, {
      accessToken: result.accessToken
    }, 'Token refreshed successfully'));
  });

  logout = asyncHandler(async (req, res) => {
    if (req.user) {
      await authService.logout(req.user._id);
    }
    
    res.clearCookie('refreshToken');
    res.status(200).json(new ApiResponse(200, null, 'Logged out successfully'));
  });
}

export default new AuthController();
