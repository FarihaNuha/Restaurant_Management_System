import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import env from '../config/env.js';

export const generateAccessToken = (userId, role, rememberMe = false) => {
  return jwt.sign(
    { id: userId.toString(), role },
    env.jwtAccessSecret,
    { expiresIn: rememberMe ? env.jwtRememberMeExpiry : env.jwtAccessExpiry }
  );
};

export const generateRefreshToken = (userId, rememberMe = false) => {
  return jwt.sign(
    { id: userId.toString(), family: crypto.randomUUID() },
    env.jwtRefreshSecret,
    { expiresIn: rememberMe ? env.jwtRememberMeExpiry : env.jwtRefreshExpiry }
  );
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.jwtAccessSecret);
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, env.jwtRefreshSecret);
};

export const generateTokenPair = (userId, role, rememberMe = false) => {
  return {
    accessToken: generateAccessToken(userId, role, rememberMe),
    refreshToken: generateRefreshToken(userId, rememberMe),
  };
};

export const getRefreshTokenExpiry = (rememberMe = false) => {
  const ms = rememberMe
    ? parseDuration(env.jwtRememberMeExpiry)
    : parseDuration(env.jwtRefreshExpiry);
  return new Date(Date.now() + ms);
};

function parseDuration(duration) {
  const match = duration.match(/^(\d+)([smhd])$/);
  if (!match) return 7 * 24 * 60 * 60 * 1000;
  const value = parseInt(match[1], 10);
  switch (match[2]) {
    case 's': return value * 1000;
    case 'm': return value * 60 * 1000;
    case 'h': return value * 60 * 60 * 1000;
    case 'd': return value * 24 * 60 * 60 * 1000;
    default: return 7 * 24 * 60 * 60 * 1000;
  }
}
