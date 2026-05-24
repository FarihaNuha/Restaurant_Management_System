import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import * as authService from '../services/auth.service.js';

export const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body);
  ApiResponse.created(result, 'Registration successful').send(res);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.loginUser(email, password);
  ApiResponse.success(result, 'Login successful').send(res);
});

export const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  const result = await authService.refreshUserToken(refreshToken);
  ApiResponse.success(result, 'Token refreshed').send(res);
});

export const logout = asyncHandler(async (req, res) => {
  await authService.logoutUser(req.user._id);
  ApiResponse.success(null, 'Logged out successfully').send(res);
});

export const me = asyncHandler(async (req, res) => {
  ApiResponse.success(req.user, 'User retrieved').send(res);
});
