import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import { sanitizeUser } from '../utils/helpers.js';
import { generateTokenPair, verifyRefreshToken, getRefreshTokenExpiry } from './token.service.js';
import { sendOTPEmail, sendWelcomeEmail } from './email.service.js';

const MAX_REFRESH_TOKENS = 10;

export const registerUser = async (userData) => {
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    throw ApiError.conflict('User with this email already exists');
  }

  const user = await User.create(userData);
  const otp = user.generateOTP('email_verification');
  await user.save({ validateBeforeSave: false });

  await sendOTPEmail(user.email, otp, 'email_verification');

  const tokens = generateTokenPair(user._id, user.role);

  const expiresAt = getRefreshTokenExpiry(false);
  const decoded = verifyRefreshToken(tokens.refreshToken);
  user.refreshTokens.push({
    token: tokens.refreshToken,
    family: decoded.family,
    expiresAt,
    createdAt: new Date(),
  });
  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  return { user: sanitizeUser(user), tokens, emailVerified: false };
};

export const verifyEmailOTP = async (email, otp) => {
  const user = await User.findOne({ email }).select('+otp +otpExpiry +otpPurpose +otpAttempts');
  if (!user) throw ApiError.notFound('User not found');

  if (user.emailVerified) {
    throw ApiError.badRequest('Email already verified');
  }

  const isValid = user.verifyOTP(otp, 'email_verification');
  if (!isValid) {
    await user.save({ validateBeforeSave: false });
    throw ApiError.badRequest(user.otpAttempts >= 5 ? 'Too many attempts. Request a new OTP.' : 'Invalid or expired OTP');
  }

  user.emailVerified = true;
  await user.save({ validateBeforeSave: false });

  await sendWelcomeEmail(user.email, user.name);

  return { message: 'Email verified successfully' };
};

export const resendOTP = async (email, purpose = 'email_verification') => {
  const user = await User.findOne({ email }).select('+otpExpiry');
  if (!user) throw ApiError.notFound('User not found');

  if (purpose === 'email_verification' && user.emailVerified) {
    throw ApiError.badRequest('Email already verified');
  }

  if (user.otpExpiry && user.otpExpiry > new Date()) {
    const remaining = Math.ceil((user.otpExpiry - new Date()) / 1000 / 60);
    throw ApiError.badRequest(`Please wait ${remaining} minute(s) before requesting a new OTP`);
  }

  const otp = user.generateOTP(purpose);
  await user.save({ validateBeforeSave: false });

  await sendOTPEmail(user.email, otp, purpose);

  return { message: 'OTP sent successfully' };
};

export const loginUser = async (email, password, rememberMe = false, ip = '', userAgent = '') => {
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  if (!user.isActive) {
    throw ApiError.forbidden('Account has been deactivated. Contact your administrator.');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  if (!user.emailVerified) {
    const otp = user.generateOTP('email_verification');
    await user.save({ validateBeforeSave: false });
    await sendOTPEmail(user.email, otp, 'email_verification');
    throw ApiError.forbidden('Email not verified. A new verification code has been sent to your email.');
  }

  const tokens = generateTokenPair(user._id, user.role, rememberMe);
  const expiresAt = getRefreshTokenExpiry(rememberMe);
  const decoded = verifyRefreshToken(tokens.refreshToken);

  if (user.refreshTokens.length >= MAX_REFRESH_TOKENS) {
    user.refreshTokens = user.refreshTokens.slice(-MAX_REFRESH_TOKENS + 1);
  }

  user.refreshTokens.push({
    token: tokens.refreshToken,
    family: decoded.family,
    expiresAt,
    createdAt: new Date(),
    device: userAgent?.substring(0, 100),
    ip,
  });

  user.lastLogin = new Date();
  user.lastLoginIp = ip;
  user.lastLoginDevice = userAgent?.substring(0, 100);

  user.loginHistory.unshift({
    ip,
    userAgent: userAgent?.substring(0, 200),
    device: userAgent?.substring(0, 100),
    loginAt: new Date(),
    success: true,
    method: 'password',
  });

  if (user.loginHistory.length > 50) {
    user.loginHistory = user.loginHistory.slice(0, 50);
  }

  await user.save({ validateBeforeSave: false });

  return { user: sanitizeUser(user), tokens };
};

export const refreshUserToken = async (oldRefreshToken, ip = '', userAgent = '') => {
  try {
    const decoded = verifyRefreshToken(oldRefreshToken);
    const user = await User.findById(decoded.id).select('+refreshTokens +tokenVersion +passwordChangedAt');

    if (!user || !user.isActive) {
      throw ApiError.unauthorized('Invalid refresh token');
    }

    const storedToken = user.refreshTokens.find(
      (t) => t.token === oldRefreshToken && !t.isRevoked
    );
    if (!storedToken) {
      const familyToken = user.refreshTokens.find((t) => t.family === decoded.family);
      if (familyToken) {
        user.refreshTokens.forEach((t) => {
          if (t.family === decoded.family) t.isRevoked = true;
        });
        await user.save({ validateBeforeSave: false });
      }
      throw ApiError.unauthorized('Refresh token has been revoked. Please login again.');
    }

    if (storedToken.expiresAt < new Date()) {
      user.refreshTokens = user.refreshTokens.filter((t) => t.token !== oldRefreshToken);
      await user.save({ validateBeforeSave: false });
      throw ApiError.unauthorized('Refresh token expired. Please login again.');
    }

    if (user.isPasswordChangedAfter(decoded.iat)) {
      user.refreshTokens = [];
      await user.save({ validateBeforeSave: false });
      throw ApiError.unauthorized('Password has been changed. Please login again.');
    }

    const isRememberMe = (storedToken.expiresAt - new Date()) > (7 * 24 * 60 * 60 * 1000);

    const tokens = generateTokenPair(user._id, user.role, isRememberMe);
    const newExpiry = getRefreshTokenExpiry(isRememberMe);
    const newDecoded = verifyRefreshToken(tokens.refreshToken);

    user.refreshTokens = user.refreshTokens.filter((t) => t.token !== oldRefreshToken);

    if (user.refreshTokens.length >= MAX_REFRESH_TOKENS) {
      user.refreshTokens = user.refreshTokens.slice(-MAX_REFRESH_TOKENS + 1);
    }

    user.refreshTokens.push({
      token: tokens.refreshToken,
      family: newDecoded.family,
      expiresAt: newExpiry,
      createdAt: new Date(),
      device: userAgent?.substring(0, 100),
      ip,
    });

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    return { user: sanitizeUser(user), tokens };
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw ApiError.unauthorized('Invalid or expired refresh token');
  }
};

export const logoutUser = async (userId, refreshToken) => {
  if (refreshToken) {
    const user = await User.findById(userId).select('+refreshTokens');
    if (user) {
      user.refreshTokens = user.refreshTokens.filter((t) => t.token !== refreshToken);
      await user.save({ validateBeforeSave: false });
    }
  } else {
    await User.findByIdAndUpdate(userId, { $set: { refreshTokens: [] } });
  }
};

export const logoutAllSessions = async (userId) => {
  await User.findByIdAndUpdate(userId, { $set: { refreshTokens: [] } });
};

export const forgotPassword = async (email) => {
  const user = await User.findOne({ email });
  if (!user) {
    return { message: 'If an account with that email exists, a password reset OTP has been sent.' };
  }

  const otp = user.generateOTP('password_reset');
  await user.save({ validateBeforeSave: false });

  await sendOTPEmail(user.email, otp, 'password_reset');

  return { message: 'If an account with that email exists, a password reset OTP has been sent.' };
};

export const resetPassword = async (email, otp, newPassword) => {
  const user = await User.findOne({ email }).select('+otp +otpExpiry +otpPurpose +otpAttempts +password');
  if (!user) throw ApiError.notFound('User not found');

  const isValid = user.verifyOTP(otp, 'password_reset');
  if (!isValid) {
    await user.save({ validateBeforeSave: false });
    throw ApiError.badRequest(user.otpAttempts >= 5 ? 'Too many attempts. Request a new OTP.' : 'Invalid or expired OTP');
  }

  user.password = newPassword;
  user.refreshTokens = [];
  user.tokenVersion = (user.tokenVersion || 0) + 1;
  await user.save();

  return { message: 'Password reset successfully. Please login with your new password.' };
};

export const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId).select('+password');
  if (!user) throw ApiError.notFound('User not found');

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) throw ApiError.badRequest('Current password is incorrect');

  user.password = newPassword;
  user.refreshTokens = [];
  user.tokenVersion = (user.tokenVersion || 0) + 1;
  await user.save();

  return { message: 'Password changed successfully. Please login again.' };
};

export const getActiveSessions = async (userId) => {
  const user = await User.findById(userId).select('+refreshTokens');
  if (!user) throw ApiError.notFound('User not found');

  return user.refreshTokens
    .filter((t) => !t.isRevoked && t.expiresAt > new Date())
    .map((t) => ({
      id: t._id,
      family: t.family,
      createdAt: t.createdAt,
      expiresAt: t.expiresAt,
      device: t.device,
      ip: t.ip,
      isCurrent: false,
    }));
};

export const revokeSession = async (userId, family) => {
  const user = await User.findById(userId).select('+refreshTokens');
  if (!user) throw ApiError.notFound('User not found');

  user.refreshTokens = user.refreshTokens.map((t) =>
    t.family === family ? { ...t, isRevoked: true } : t
  );
  await user.save({ validateBeforeSave: false });
};
