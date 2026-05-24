import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import Staff from '../models/Staff.js';
import { calculatePagination, getPaginationMeta } from '../utils/helpers.js';

export const getStaffList = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;
  const { page, limit, skip } = calculatePagination(req.query.page, req.query.limit);
  const { department, role, isActive, search } = req.query;

  const filter = { restaurant: restaurantId };
  if (department) filter.department = department;
  if (role) filter.role = role;
  if (isActive !== undefined) filter.isActive = isActive === 'true';
  if (search) filter.name = { $regex: search, $options: 'i' };

  const [staff, total] = await Promise.all([
    Staff.find(filter).sort({ name: 1 }).skip(skip).limit(limit),
    Staff.countDocuments(filter),
  ]);

  ApiResponse.success({ staff, pagination: getPaginationMeta(total, page, limit) }, 'Staff list retrieved').send(res);
});

export const getStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.findOne({ _id: req.params.id, restaurant: req.user.restaurant });
  if (!staff) throw ApiError.notFound('Staff member not found');
  ApiResponse.success(staff, 'Staff member retrieved').send(res);
});

export const createStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.create({ ...req.body, restaurant: req.user.restaurant });
  ApiResponse.created(staff, 'Staff member created').send(res);
});

export const updateStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.findOneAndUpdate(
    { _id: req.params.id, restaurant: req.user.restaurant },
    req.body,
    { new: true, runValidators: true }
  );
  if (!staff) throw ApiError.notFound('Staff member not found');
  ApiResponse.success(staff, 'Staff member updated').send(res);
});

export const deleteStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.findOneAndDelete({ _id: req.params.id, restaurant: req.user.restaurant });
  if (!staff) throw ApiError.notFound('Staff member not found');
  ApiResponse.success(null, 'Staff member deleted').send(res);
});
