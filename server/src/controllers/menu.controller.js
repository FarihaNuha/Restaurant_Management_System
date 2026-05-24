import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import MenuItem from '../models/MenuItem.js';
import { calculatePagination, getPaginationMeta } from '../utils/helpers.js';

export const getMenuItems = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;
  const { page, limit, skip } = calculatePagination(req.query.page, req.query.limit);
  const { category, isAvailable, isFeatured, search } = req.query;

  const filter = { restaurant: restaurantId };
  if (category) filter.category = category;
  if (isAvailable !== undefined) filter.isAvailable = isAvailable === 'true';
  if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
  if (search) filter.$text = { $search: search };

  const [items, total] = await Promise.all([
    MenuItem.find(filter).sort({ category: 1, sortOrder: 1 }).skip(skip).limit(limit),
    MenuItem.countDocuments(filter),
  ]);

  ApiResponse.success({
    items,
    pagination: getPaginationMeta(total, page, limit),
  }, 'Menu items retrieved').send(res);
});

export const getMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOne({ _id: req.params.id, restaurant: req.user.restaurant });
  if (!item) throw ApiError.notFound('Menu item not found');
  ApiResponse.success(item, 'Menu item retrieved').send(res);
});

export const createMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.create({ ...req.body, restaurant: req.user.restaurant });
  ApiResponse.created(item, 'Menu item created').send(res);
});

export const updateMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOneAndUpdate(
    { _id: req.params.id, restaurant: req.user.restaurant },
    req.body,
    { new: true, runValidators: true }
  );
  if (!item) throw ApiError.notFound('Menu item not found');
  ApiResponse.success(item, 'Menu item updated').send(res);
});

export const deleteMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOneAndDelete({ _id: req.params.id, restaurant: req.user.restaurant });
  if (!item) throw ApiError.notFound('Menu item not found');
  ApiResponse.success(null, 'Menu item deleted').send(res);
});

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await MenuItem.distinct('category', { restaurant: req.user.restaurant });
  ApiResponse.success(categories, 'Categories retrieved').send(res);
});
