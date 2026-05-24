import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';
import { calculatePagination, getPaginationMeta, generateOrderNumber } from '../utils/helpers.js';
import { SOCKET_EVENTS, emitToRestaurant } from '../services/socket.service.js';

export const getOrders = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;
  const { page, limit, skip } = calculatePagination(req.query.page, req.query.limit);
  const { status, table, date } = req.query;

  const filter = { restaurant: restaurantId };
  if (status) filter.status = status;
  if (table) filter.table = table;
  if (date) {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    filter.createdAt = { $gte: start, $lt: end };
  }

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('server', 'name avatar')
      .populate('items.menuItem', 'name image'),
    Order.countDocuments(filter),
  ]);

  ApiResponse.success({ orders, pagination: getPaginationMeta(total, page, limit) }, 'Orders retrieved').send(res);
});

export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, restaurant: req.user.restaurant })
    .populate('server', 'name avatar')
    .populate('items.menuItem', 'name image price');
  if (!order) throw ApiError.notFound('Order not found');
  ApiResponse.success(order, 'Order retrieved').send(res);
});

export const createOrder = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;
  const items = req.body.items;

  const menuItems = await MenuItem.find({ _id: { $in: items.map((i) => i.menuItem) }, restaurant: restaurantId });
  const menuItemMap = new Map(menuItems.map((m) => [m._id.toString(), m]));

  let subtotal = 0;
  const orderItems = items.map((item) => {
    const menuItem = menuItemMap.get(item.menuItem);
    if (!menuItem) throw ApiError.notFound(`Menu item ${item.menuItem} not found`);

    const modifiersTotal = (item.modifiers || []).reduce((sum, m) => sum + (m.price || 0), 0);
    const itemTotal = (menuItem.price + modifiersTotal) * item.quantity;
    subtotal += itemTotal;

    return {
      menuItem: item.menuItem,
      name: menuItem.name,
      quantity: item.quantity,
      unitPrice: menuItem.price,
      modifiers: item.modifiers || [],
      notes: item.notes,
      totalPrice: itemTotal,
      preparationTime: menuItem.preparationTime,
    };
  });

  const order = await Order.create({
    restaurant: restaurantId,
    orderNumber: generateOrderNumber(),
    table: req.body.table,
    tableNumber: req.body.tableNumber,
    server: req.user._id,
    items: orderItems,
    subtotal,
    total: subtotal,
    isTakeaway: req.body.isTakeaway || false,
    isDineIn: req.body.isDineIn !== false,
    guestCount: req.body.guestCount || 1,
    customer: req.body.customer,
    notes: req.body.notes,
  });

  const populatedOrder = await Order.findById(order._id)
    .populate('server', 'name avatar')
    .populate('items.menuItem', 'name image');

  emitToRestaurant(restaurantId, SOCKET_EVENTS.ORDER_NEW, populatedOrder);

  ApiResponse.created(populatedOrder, 'Order created').send(res);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, itemId } = req.body;
  const order = await Order.findOne({ _id: req.params.id, restaurant: req.user.restaurant });

  if (!order) throw ApiError.notFound('Order not found');

  if (itemId) {
    const item = order.items.id(itemId);
    if (!item) throw ApiError.notFound('Order item not found');
    item.status = status;
    if (status === 'preparing') item.startedAt = new Date();
    if (status === 'completed' || status === 'served') item.completedAt = new Date();
  } else {
    order.status = status;
    if (status === 'completed' || status === 'cancelled') {
      if (status === 'cancelled') {
        order.voidedAt = new Date();
        order.voidedBy = req.user._id;
      }
    }
  }

  await order.save();

  const updatedOrder = await Order.findById(order._id)
    .populate('server', 'name avatar')
    .populate('items.menuItem', 'name image');

  emitToRestaurant(req.user.restaurant, SOCKET_EVENTS.ORDER_UPDATE, updatedOrder);

  ApiResponse.success(updatedOrder, 'Order status updated').send(res);
});

export const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOneAndDelete({ _id: req.params.id, restaurant: req.user.restaurant });
  if (!order) throw ApiError.notFound('Order not found');
  ApiResponse.success(null, 'Order deleted').send(res);
});
