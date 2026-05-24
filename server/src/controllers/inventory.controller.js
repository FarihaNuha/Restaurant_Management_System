import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import Inventory from '../models/Inventory.js';
import { calculatePagination, getPaginationMeta } from '../utils/helpers.js';

export const getInventoryItems = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;
  const { page, limit, skip } = calculatePagination(req.query.page, req.query.limit);
  const { category, isLowStock, search } = req.query;

  const filter = { restaurant: restaurantId };
  if (category) filter.category = category;
  if (isLowStock !== undefined) filter.isLowStock = isLowStock === 'true';
  if (search) filter.name = { $regex: search, $options: 'i' };

  const [items, total] = await Promise.all([
    Inventory.find(filter).sort({ category: 1, name: 1 }).skip(skip).limit(limit),
    Inventory.countDocuments(filter),
  ]);

  ApiResponse.success({ items, pagination: getPaginationMeta(total, page, limit) }, 'Inventory items retrieved').send(res);
});

export const getInventoryItem = asyncHandler(async (req, res) => {
  const item = await Inventory.findOne({ _id: req.params.id, restaurant: req.user.restaurant });
  if (!item) throw ApiError.notFound('Inventory item not found');
  ApiResponse.success(item, 'Inventory item retrieved').send(res);
});

export const createInventoryItem = asyncHandler(async (req, res) => {
  const item = await Inventory.create({ ...req.body, restaurant: req.user.restaurant });
  ApiResponse.created(item, 'Inventory item created').send(res);
});

export const updateInventoryItem = asyncHandler(async (req, res) => {
  const item = await Inventory.findOneAndUpdate(
    { _id: req.params.id, restaurant: req.user.restaurant },
    req.body,
    { new: true, runValidators: true }
  );
  if (!item) throw ApiError.notFound('Inventory item not found');
  ApiResponse.success(item, 'Inventory item updated').send(res);
});

export const deleteInventoryItem = asyncHandler(async (req, res) => {
  const item = await Inventory.findOneAndDelete({ _id: req.params.id, restaurant: req.user.restaurant });
  if (!item) throw ApiError.notFound('Inventory item not found');
  ApiResponse.success(null, 'Inventory item deleted').send(res);
});

export const getInventoryCategories = asyncHandler(async (req, res) => {
  const categories = await Inventory.distinct('category', { restaurant: req.user.restaurant });
  ApiResponse.success(categories, 'Categories retrieved').send(res);
});
