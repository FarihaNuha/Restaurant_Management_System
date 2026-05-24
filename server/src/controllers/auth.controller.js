import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import * as authService from '../services/auth.service.js';

const getClientInfo = (req) => ({
  ip: req.ip || req.connection?.remoteAddress || '',
  userAgent: req.headers['user-agent'] || '',
});

export const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body);
  ApiResponse.created(result, 'Registration successful. Please verify your email.').send(res);
});

export const verifyEmail = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;
  const result = await authService.verifyEmailOTP(email, otp);
  ApiResponse.success(result, result.message).send(res);
});

export const resendOTP = asyncHandler(async (req, res) => {
  const { email, purpose } = req.body;
  const result = await authService.resendOTP(email, purpose || 'email_verification');
  ApiResponse.success(result, result.message).send(res);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password, rememberMe } = req.body;
  const { ip, userAgent } = getClientInfo(req);
  const result = await authService.loginUser(email, password, rememberMe || false, ip, userAgent);

  res.cookie('refreshToken', result.tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: rememberMe ? 30 * 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000,
    path: '/api/auth',
  });

  ApiResponse.success({
    user: result.user,
    tokens: result.tokens,
  }, 'Login successful').send(res);
});

export const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  const cookieToken = req.cookies?.refreshToken;
  const token = refreshToken || cookieToken;

  if (!token) {
    return ApiResponse.error(401, 'Refresh token is required').send(res);
  }

  const { ip, userAgent } = getClientInfo(req);
  const result = await authService.refreshUserToken(token, ip, userAgent);

  res.cookie('refreshToken', result.tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/api/auth',
  });

  ApiResponse.success({
    user: result.user,
    tokens: result.tokens,
  }, 'Token refreshed').send(res);
});

export const logout = asyncHandler(async (req, res) => {
  const refreshToken = req.body?.refreshToken || req.cookies?.refreshToken;
  await authService.logoutUser(req.user._id, refreshToken);

  res.clearCookie('refreshToken', { path: '/api/auth' });

  ApiResponse.success(null, 'Logged out successfully').send(res);
});

export const logoutAll = asyncHandler(async (req, res) => {
  await authService.logoutAllSessions(req.user._id);

  res.clearCookie('refreshToken', { path: '/api/auth' });

  ApiResponse.success(null, 'Logged out from all devices').send(res);
});

export const me = asyncHandler(async (req, res) => {
  ApiResponse.success(req.user, 'User retrieved').send(res);
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const result = await authService.forgotPassword(email);
  ApiResponse.success(result, result.message).send(res);
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { email, otp, newPassword } = req.body;
  const result = await authService.resetPassword(email, otp, newPassword);
  ApiResponse.success(result, result.message).send(res);
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const result = await authService.changePassword(req.user._id, currentPassword, newPassword);
  ApiResponse.success(result, result.message).send(res);
});

export const sessions = asyncHandler(async (req, res) => {
  const sessions = await authService.getActiveSessions(req.user._id);
  ApiResponse.success(sessions, 'Active sessions retrieved').send(res);
});

export const revokeSession = asyncHandler(async (req, res) => {
  const { family } = req.params;
  await authService.revokeSession(req.user._id, family);
  ApiResponse.success(null, 'Session revoked').send(res);
});
