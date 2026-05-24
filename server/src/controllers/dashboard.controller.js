import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import Order from '../models/Order.js';
import Reservation from '../models/Reservation.js';
import Inventory from '../models/Inventory.js';
import Staff from '../models/Staff.js';

export const getStats = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    totalOrders,
    todayOrders,
    totalRevenue,
    todayRevenue,
    activeReservations,
    totalStaff,
    activeStaff,
    lowStockItems,
  ] = await Promise.all([
    Order.countDocuments({ restaurant: restaurantId }),
    Order.countDocuments({ restaurant: restaurantId, createdAt: { $gte: today } }),
    Order.aggregate([
      { $match: { restaurant: restaurantId, isPaid: true } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]),
    Order.aggregate([
      { $match: { restaurant: restaurantId, isPaid: true, createdAt: { $gte: today } } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]),
    Reservation.countDocuments({ restaurant: restaurantId, status: 'confirmed' }),
    Staff.countDocuments({ restaurant: restaurantId }),
    Staff.countDocuments({ restaurant: restaurantId, isActive: true }),
    Inventory.countDocuments({ restaurant: restaurantId, isLowStock: true }),
  ]);

  const stats = {
    totalOrders,
    todayOrders,
    totalRevenue: totalRevenue[0]?.total || 0,
    todayRevenue: todayRevenue[0]?.total || 0,
    activeReservations,
    totalStaff,
    activeStaff,
    lowStockItems,
  };

  ApiResponse.success(stats, 'Dashboard stats retrieved').send(res);
});

export const getRevenueChart = asyncHandler(async (req, res) => {
  const { days = 7 } = req.query;
  const restaurantId = req.user.restaurant;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - parseInt(days));

  const revenue = await Order.aggregate([
    {
      $match: {
        restaurant: restaurantId,
        isPaid: true,
        createdAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        revenue: { $sum: '$total' },
        orders: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  ApiResponse.success(revenue, 'Revenue chart data retrieved').send(res);
});

export const getPopularDishes = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;

  const dishes = await Order.aggregate([
    { $match: { restaurant: restaurantId } },
    { $unwind: '$items' },
    {
      $group: {
        _id: '$items.name',
        totalQuantity: { $sum: '$items.quantity' },
        totalRevenue: { $sum: '$items.totalPrice' },
        orderCount: { $sum: 1 },
      },
    },
    { $sort: { totalQuantity: -1 } },
    { $limit: 10 },
  ]);

  ApiResponse.success(dishes, 'Popular dishes retrieved').send(res);
});

export const getRecentOrders = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;

  const orders = await Order.find({ restaurant: restaurantId })
    .sort({ createdAt: -1 })
    .limit(10)
    .populate('server', 'name avatar');

  ApiResponse.success(orders, 'Recent orders retrieved').send(res);
});
