import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { ROLES, OTP_LENGTH, OTP_EXPIRY_MINUTES } from '../utils/constants.js';

const loginHistorySchema = new mongoose.Schema({
  ip: String,
  userAgent: String,
  device: String,
  location: String,
  loginAt: { type: Date, default: Date.now },
  success: Boolean,
  method: { type: String, enum: ['password', 'refresh_token', 'remember_me'], default: 'password' },
}, { _id: false });

const refreshTokenSchema = new mongoose.Schema({
  token: { type: String, required: true },
  family: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  isRevoked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  device: String,
  ip: String,
}, { _id: false });

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.STAFF,
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
    },
    avatar: {
      type: String,
      default: '',
    },
    phone: {
      type: String,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },

    emailVerified: {
      type: Boolean,
      default: false,
    },
    otp: {
      type: String,
      select: false,
    },
    otpExpiry: {
      type: Date,
      select: false,
    },
    otpPurpose: {
      type: String,
      enum: ['email_verification', 'password_reset'],
      select: false,
    },
    otpAttempts: {
      type: Number,
      default: 0,
      select: false,
    },

    resetPasswordToken: {
      type: String,
      select: false,
    },
    resetPasswordExpiry: {
      type: Date,
      select: false,
    },

    refreshTokens: {
      type: [refreshTokenSchema],
      select: false,
      default: [],
    },
    tokenVersion: {
      type: Number,
      default: 0,
    },

    lastLogin: {
      type: Date,
    },
    lastLoginIp: String,
    lastLoginDevice: String,

    loginHistory: {
      type: [loginHistorySchema],
      default: [],
      maxlength: 50,
    },

    passwordChangedAt: Date,

    preferences: {
      language: { type: String, default: 'en' },
      theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
      notifications: { type: Boolean, default: true },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

userSchema.index({ email: 1 });
userSchema.index({ restaurant: 1, role: 1 });
userSchema.index({ 'refreshTokens.expiresAt': 1 }, { expireAfterSeconds: 0 });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  this.passwordChangedAt = new Date();
  next();
});

userSchema.pre('save', function (next) {
  if (this.isModified('password')) {
    this.refreshTokens = [];
    this.tokenVersion = (this.tokenVersion || 0) + 1;
  }
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.isPasswordChangedAfter = function (jwtTimestamp) {
  if (this.passwordChangedAt) {
    const changedAt = Math.floor(this.passwordChangedAt.getTime() / 1000);
    return jwtTimestamp < changedAt;
  }
  return false;
};

userSchema.methods.generateOTP = function (purpose = 'email_verification') {
  const otp = Array.from({ length: OTP_LENGTH }, () => Math.floor(Math.random() * 10)).join('');
  this.otp = otp;
  this.otpExpiry = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
  this.otpPurpose = purpose;
  this.otpAttempts = 0;
  return otp;
};

userSchema.methods.verifyOTP = function (otp, purpose) {
  if (this.otpPurpose !== purpose) return false;
  if (this.otpAttempts >= 5) return false;
  if (!this.otpExpiry || this.otpExpiry < new Date()) return false;
  if (this.otp !== otp) {
    this.otpAttempts = (this.otpAttempts || 0) + 1;
    return false;
  }
  this.otp = undefined;
  this.otpExpiry = undefined;
  this.otpPurpose = undefined;
  this.otpAttempts = 0;
  return true;
};

userSchema.methods.generateResetToken = function () {
  const token = crypto.randomBytes(32).toString('hex');
  this.resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');
  this.resetPasswordExpiry = Date.now() + 60 * 60 * 1000;
  return token;
};

const User = mongoose.model('User', userSchema);
export default User;
